package ir.lawtica.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.webkit.ValueCallback;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.view.Gravity;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    private WebView web;
    private TextView offlineBar;
    private ConnectivityManager.NetworkCallback netCallback;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#101C2C"));

        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));

        offlineBar = new TextView(this);
        offlineBar.setText("📴 اینترنت نیست؛ مقاله‌ها، کوییز و ابزارها آفلاین کار می‌کنن و سندهای بازشده از حافظه میان.");
        offlineBar.setTextColor(Color.WHITE);
        offlineBar.setTextSize(13);
        offlineBar.setGravity(Gravity.CENTER);
        float dp = getResources().getDisplayMetrics().density;
        offlineBar.setPadding((int)(16*dp), (int)(10*dp), (int)(16*dp), (int)(10*dp));
        offlineBar.setBackgroundColor(Color.parseColor("#785CE4"));
        offlineBar.setVisibility(View.GONE);
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(-1, -2);
        lp.gravity = Gravity.BOTTOM;
        lp.bottomMargin = (int)(92 * getResources().getDisplayMetrics().density); // above the site dock
        root.addView(offlineBar, lp);

        setContentView(root);

        web.setBackgroundColor(Color.parseColor("#101C2C"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        // Bundled pages (file://) must be able to call the live legal-reference API.
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(true); // file:// page -> https API (CORS also set server-side)
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setUserAgentString(s.getUserAgentString() + " LawticaApp/1.2");
        web.setWebChromeClient(new WebChromeClient()); // enables alert/confirm (app update dialog)

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                String scheme = u.getScheme();
                if ("file".equals(scheme)) return false;
                // External destinations (Telegram, Instagram, share links) open in their apps.
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (Exception ignored) { }
                return true;
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                String url = req.getUrl().toString();
                if (!url.startsWith("https://mossicdn.wxyz.cc:8880/")) return null;
                if (!"GET".equalsIgnoreCase(req.getMethod())) return null;
                return fetchWithCache(url);
            }
        });

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl("file:///android_asset/www/index.html");
        }

        watchConnectivity();
    }

    /** Network-first cache for legal-reference API GETs: fresh online, last copy offline. */
    private WebResourceResponse fetchWithCache(String url) {
        File cacheFile = new File(getCacheDir(), "api_" + md5(url));
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
            c.setConnectTimeout(5000);
            c.setReadTimeout(8000);
            c.setRequestProperty("Accept", "application/json");
            int code = c.getResponseCode();
            InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
            byte[] body = readAll(in);
            if (code == 200) {
                try (FileOutputStream fos = new FileOutputStream(cacheFile)) { fos.write(body); }
                catch (Exception ignored) { }
            }
            Map<String, String> headers = new HashMap<>();
            headers.put("Access-Control-Allow-Origin", "*");
            return new WebResourceResponse("application/json", "utf-8", code, "OK",
                    headers, new ByteArrayInputStream(body));
        } catch (Exception e) {
            if (cacheFile.exists()) {
                try {
                    byte[] body = readAll(new FileInputStream(cacheFile));
                    Map<String, String> headers = new HashMap<>();
                    headers.put("Access-Control-Allow-Origin", "*");
                    headers.put("X-Lawtica-Cache", "offline");
                    return new WebResourceResponse("application/json", "utf-8", 200, "OK",
                            headers, new ByteArrayInputStream(body));
                } catch (Exception ignored) { }
            }
            Map<String, String> headers = new HashMap<>();
            headers.put("Access-Control-Allow-Origin", "*");
            return new WebResourceResponse("application/json", "utf-8", 503, "Offline",
                    headers, new ByteArrayInputStream(new byte[]{123,125}));
        }
    }

    private static byte[] readAll(InputStream in) throws Exception {
        if (in == null) return new byte[0];
        java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        in.close();
        return out.toByteArray();
    }

    private static String md5(String s) {
        try {
            byte[] d = MessageDigest.getInstance("MD5").digest(s.getBytes("UTF-8"));
            StringBuilder sb = new StringBuilder();
            for (byte b : d) sb.append(String.format("%02x", b));
            return sb.toString();
        } catch (Exception e) { return String.valueOf(s.hashCode()); }
    }

    private void watchConnectivity() {
        ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
        updateOfflineBar(isOnline(cm));
        netCallback = new ConnectivityManager.NetworkCallback() {
            @Override public void onAvailable(Network n) { runOnUiThread(new Runnable(){public void run(){updateOfflineBar(true);}}); }
            @Override public void onLost(Network n) { runOnUiThread(new Runnable(){public void run(){updateOfflineBar(false);}}); }
        };
        try { cm.registerDefaultNetworkCallback(netCallback); } catch (Exception ignored) { }
    }

    private boolean isOnline(ConnectivityManager cm) {
        try {
            Network n = cm.getActiveNetwork();
            if (n == null) return false;
            NetworkCapabilities cap = cm.getNetworkCapabilities(n);
            return cap != null && cap.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        } catch (Exception e) { return true; }
    }

    private void updateOfflineBar(boolean online) {
        offlineBar.setVisibility(online ? View.GONE : View.VISIBLE);
    }

    @Override
    public void onBackPressed() {
        // Close the document drawer first, then walk web history, then exit.
        web.evaluateJavascript(
            "(function(){var n=document.querySelector('.nav-links');" +
            "if(n&&n.classList.contains('open')){n.classList.remove('open');document.body.classList.remove('menu-open');return 'drawer'}" +
            "var d=document.getElementById('drawer');" +
            "if(d&&d.classList.contains('open')){closeDrawer();return 'drawer'}return ''})()",
            new ValueCallback<String>() {
                public void onReceiveValue(String value) {
                    if (value != null && value.contains("drawer")) return;
                    if (web.canGoBack()) web.goBack();
                    else finish();
                }
            });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
            if (netCallback != null) cm.unregisterNetworkCallback(netCallback);
        } catch (Exception ignored) { }
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
