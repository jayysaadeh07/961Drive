package com.jay.lebanesedriving;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsAnimation;

import java.util.List;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Bridge between the web app and the home-screen widget. */
@CapacitorPlugin(name = "WidgetBridge")
public class WidgetBridge extends Plugin {

    static String pending = null;
    private int lastIme = -1;

    /** v1.8.2: tell the web app how tall the on-screen keyboard is, frame by frame while it slides,
     *  so bottom sheets can sit right on top of it (edge-to-edge apps are not resized by Android). */
    @Override
    public void load() {
        if (Build.VERSION.SDK_INT < 30) return;
        try {
            final View wv = getBridge().getWebView();
            wv.setWindowInsetsAnimationCallback(new WindowInsetsAnimation.Callback(WindowInsetsAnimation.Callback.DISPATCH_MODE_CONTINUE_ON_SUBTREE) {
                @Override
                public WindowInsets onProgress(WindowInsets insets, List<WindowInsetsAnimation> running) { sendIme(insets); return insets; }
                @Override
                public void onEnd(WindowInsetsAnimation animation) { resend(wv); wv.postDelayed(() -> resend(wv), 120); }
            });
            /* the page may be resized after the keyboard moved: measure again */
            wv.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> { if (b - t != ob - ot) { resend(wv); wv.postDelayed(() -> resend(wv), 80); } });
        } catch (Exception ignored) {}
    }

    /** How many CSS pixels of the web page the keyboard actually covers.
     *  0 when Android already shrank the page for the keyboard (no double lift). */
    private int imeCss(WindowInsets insets) {
        if (Build.VERSION.SDK_INT < 30) return 0;
        int ime = insets.getInsets(WindowInsets.Type.ime()).bottom;
        if (ime <= 0) return 0;
        View wv = getBridge().getWebView();
        View root = wv.getRootView();
        int[] loc = new int[2];
        wv.getLocationInWindow(loc);
        int wvBottom = loc[1] + wv.getHeight();
        int kbTop = root.getHeight() - ime;
        int px = Math.max(0, wvBottom - kbTop);
        float d = getContext().getResources().getDisplayMetrics().density;
        return Math.round(px / (d > 0 ? d : 1));
    }

    private void resend(View wv) {
        try { WindowInsets i = wv.getRootWindowInsets(); if (i != null) sendIme(i); } catch (Exception ignored) {}
    }

    private void sendIme(WindowInsets insets) {
        if (Build.VERSION.SDK_INT < 30) return;
        int h = imeCss(insets);
        if (h == lastIme) return;
        lastIme = h;
        JSObject r = new JSObject();
        r.put("h", h);
        notifyListeners("ime", r);
    }

    /** v1.8.3: paint the window behind the page in the app's background colour,
     *  so nothing grey flashes while the keyboard opens or closes. */
    @PluginMethod
    public void setBg(PluginCall call) {
        String c = call.getString("color");
        if (c == null) { call.resolve(); return; }
        try {
            final int col = Color.parseColor(c);
            getActivity().runOnUiThread(() -> {
                try {
                    getActivity().getWindow().setBackgroundDrawable(new ColorDrawable(col));
                    getBridge().getWebView().setBackgroundColor(col);
                } catch (Exception ignored) {}
            });
        } catch (Exception ignored) {}
        call.resolve();
    }

    /** Current keyboard height in CSS pixels (-1 = unknown on old Android). */
    @PluginMethod
    public void ime(PluginCall call) {
        JSObject r = new JSObject();
        int h = -1;
        try {
            if (Build.VERSION.SDK_INT >= 30) {
                WindowInsets i = getBridge().getWebView().getRootWindowInsets();
                if (i != null) h = imeCss(i);
                lastIme = h;
            }
        } catch (Exception ignored) {}
        r.put("h", h);
        call.resolve(r);
    }

    /** The app sends its latest numbers; the widget redraws right away. */
    @PluginMethod
    public void update(PluginCall call) {
        String json = call.getString("json");
        if (json == null) { call.reject("missing json"); return; }
        Context ctx = getContext();
        ctx.getSharedPreferences(DriveWidget.PREFS, Context.MODE_PRIVATE).edit().putString("data", json).apply();
        try { DriveWidget.updateAll(ctx); } catch (Exception ignored) {}
        try { CountdownWidget.updateAll(ctx); } catch (Exception ignored) {}
        call.resolve();
    }

    /** What the widget asked for when it opened the app ("exam", "review" or "home"). */
    @PluginMethod
    public void takeAction(PluginCall call) {
        JSObject r = new JSObject();
        r.put("go", pending == null ? "" : pending);
        pending = null;
        call.resolve(r);
    }

    static boolean capture(Intent intent) {
        if (intent == null) return false;
        Uri u = intent.getData();
        if (u == null || !"drive961".equals(u.getScheme())) return false;
        pending = u.getLastPathSegment();
        intent.setData(null);
        return true;
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        if (capture(intent) && pending != null) {
            JSObject r = new JSObject();
            r.put("go", pending);
            notifyListeners("action", r, true);
            pending = null;
        }
    }
}
