package com.jay.lebanesedriving;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.DashPathEffect;
import android.graphics.Paint;
import android.graphics.RectF;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.SizeF;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.TimeZone;

/** 961Drive home-screen widget: one widget, a different layout for each size. */
public class DriveWidget extends AppWidgetProvider {

    static final String PREFS = "w961";

    /* ids that exist in each layout (generated with the layouts) */
    static final Map<String, int[]> M = new HashMap<>();
    static {
        M.put("w_s21", new int[]{R.id.bg, R.id.content, R.id.l1, R.id.lbox, R.id.logo, R.id.logo_bg, R.id.rbox, R.id.ring, R.id.ring_pct, R.id.ring_tr, R.id.v1});
        M.put("w_s22", new int[]{R.id.b1, R.id.b1_bg, R.id.b1_ic, R.id.b1_tx, R.id.bg, R.id.chip, R.id.chip_bg, R.id.chip_ic, R.id.chip_tx, R.id.content, R.id.e_sub, R.id.ring, R.id.ring_lbl, R.id.ring_pct, R.id.ring_tr});
        M.put("w_s41", new int[]{R.id.b1, R.id.b1_bg, R.id.b1_ic, R.id.bg, R.id.c1, R.id.c2, R.id.content, R.id.div, R.id.l1, R.id.l2, R.id.logo, R.id.logo_bg, R.id.v1, R.id.v2});
        M.put("w_s42", new int[]{R.id.b1, R.id.b1_bg, R.id.b1_ic, R.id.b1_tx, R.id.b2, R.id.b2_bg, R.id.b2_ic, R.id.b2_tx, R.id.bg, R.id.brow, R.id.chip, R.id.chip_bg, R.id.chip_ic, R.id.chip_tx, R.id.content, R.id.e_sub, R.id.e_title, R.id.ebody, R.id.last_lbl, R.id.last_val, R.id.logo, R.id.logo_bg, R.id.mcol, R.id.ring, R.id.ring_lbl, R.id.ring_pct, R.id.ring_tr, R.id.t1_bg, R.id.t1_lbl, R.id.t1_val, R.id.t2_bg, R.id.t2_lbl, R.id.t2_val, R.id.title});
        M.put("w_s43", new int[]{R.id.b1, R.id.b1_bg, R.id.b1_ic, R.id.b1_tx, R.id.b2, R.id.b2_bg, R.id.b2_ic, R.id.b2_tx, R.id.bg, R.id.brow, R.id.ch_bg, R.id.ch_l, R.id.ch_r, R.id.chart, R.id.chart_f, R.id.chart_l, R.id.chbox, R.id.chip, R.id.chip_bg, R.id.chip_ic, R.id.chip_tx, R.id.content, R.id.e_sub, R.id.e_title, R.id.ebody, R.id.last_lbl, R.id.last_val, R.id.logo, R.id.logo_bg, R.id.mcol, R.id.ring, R.id.ring_lbl, R.id.ring_pct, R.id.ring_tr, R.id.t1_bg, R.id.t1_lbl, R.id.t1_val, R.id.t2_bg, R.id.t2_lbl, R.id.t2_val, R.id.title});
        M.put("w_s44", new int[]{R.id.b1, R.id.b1_bg, R.id.b1_ic, R.id.b1_tx, R.id.b2, R.id.b2_bg, R.id.b2_ic, R.id.b2_tx, R.id.bg, R.id.brow, R.id.ch_bg, R.id.ch_l, R.id.ch_r, R.id.chart, R.id.chart_f, R.id.chart_l, R.id.chbox, R.id.chip, R.id.chip_bg, R.id.chip_ic, R.id.chip_tx, R.id.content, R.id.e_sub, R.id.e_title, R.id.ebody, R.id.last_lbl, R.id.last_val, R.id.logo, R.id.logo_bg, R.id.mcol, R.id.ring, R.id.ring_lbl, R.id.ring_pct, R.id.ring_tr, R.id.s1_bar, R.id.s1_n, R.id.s1_p, R.id.s1_tr, R.id.s2_bar, R.id.s2_n, R.id.s2_p, R.id.s2_tr, R.id.s3_bar, R.id.s3_n, R.id.s3_p, R.id.s3_tr, R.id.sx_bg, R.id.sxbox, R.id.t1_bg, R.id.t1_lbl, R.id.t1_val, R.id.t2_bg, R.id.t2_lbl, R.id.t2_val, R.id.title});
        M.put("w_loading", new int[]{R.id.bg, R.id.content, R.id.logo, R.id.logo_bg, R.id.title});
    }

    /* the sizes (dp) at which each layout starts to be used */
    static final String[] KEYS = {"w_s21", "w_s22", "w_s41", "w_s42", "w_s43", "w_s44"};
    /* measured content heights (dp) with the Tajawal font: a layout is only used when it fits */
    static final float[][] MIN = {{100, 60}, {100, 184}, {230, 58}, {230, 168}, {230, 248}, {230, 325}};

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) render(ctx, mgr, id);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context ctx, AppWidgetManager mgr, int id, Bundle opts) {
        render(ctx, mgr, id);
    }

    public static void updateAll(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, DriveWidget.class));
        for (int id : ids) render(ctx, mgr, id);
    }

    static void render(Context ctx, AppWidgetManager mgr, int id) {
        try {
            Data d = Data.load(ctx);
            if (Build.VERSION.SDK_INT >= 31) {
                Map<SizeF, RemoteViews> map = new HashMap<>();
                Bundle o = mgr.getAppWidgetOptions(id);
                int wMax = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, 300);
                for (int i = 0; i < KEYS.length; i++) map.put(new SizeF(MIN[i][0], MIN[i][1]), build(ctx, d, KEYS[i], id, Math.max((int) MIN[i][0], wMax)));
                mgr.updateAppWidget(id, new RemoteViews(map));
            } else {
                Bundle o = mgr.getAppWidgetOptions(id);
                int w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250);
                int h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 180);
                String key = KEYS[0];
                for (int i = 0; i < KEYS.length; i++) if (w >= MIN[i][0] && h >= MIN[i][1]) key = KEYS[i];
                mgr.updateAppWidget(id, build(ctx, d, key, id, o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, w)));
            }
        } catch (Exception e) {
            try { mgr.updateAppWidget(id, new RemoteViews(ctx.getPackageName(), R.layout.w_loading)); } catch (Exception ignored) {}
        }
    }

    /* ---------- one layout ---------- */
    static RemoteViews build(Context ctx, Data d, String key, int wid, int wDp) {
        String pkg = ctx.getPackageName();
        int lay = ctx.getResources().getIdentifier(key + (d.rtl ? "_r" : "_l"), "layout", pkg);
        V v = new V(new RemoteViews(pkg, lay), M.get(key));
        float dens = ctx.getResources().getDisplayMetrics().density;
        v.pl = d.pal(false); v.pd = d.pal(true); v.dk = d.dark(ctx);
        v.sys = "system".equals(d.j.optString("mode", "system")) && Build.VERSION.SDK_INT >= 31;
        int inner = Math.max(120, wDp - 28 - 20);
        boolean none = d.ready < 0;
        int daysLeft = d.daysLeft();
        int due = d.due();

        v.tint(R.id.bg, "card");
        v.tint(R.id.logo_bg, "brand");
        v.tint(R.id.logo, "bink");
        v.text(R.id.title, "961Drive", "ink");

        /* days-left chip */
        if (daysLeft >= 0) {
            v.tint(R.id.chip_bg, "soft");
            v.tint(R.id.chip_ic, "brand");
            v.text(R.id.chip_tx, daysLeft == 0 ? d.s("today") : d.at("inTxt", daysLeft), "brand");
        } else v.gone(R.id.chip);

        /* ring */
        int ringDp = key.equals("w_s21") ? 44 : key.equals("w_s22") ? 80 : 72;
        int ringW = key.equals("w_s22") ? 9 : key.equals("w_s21") ? 6 : 8;
        int rpx = Math.round(ringDp * dens);
        if (v.has(R.id.ring)) {
            v.bitmap(R.id.ring_tr, arc(rpx, ringW * dens, 100)); v.tint(R.id.ring_tr, "track");
            v.bitmap(R.id.ring, arc(rpx, ringW * dens, none ? 0 : d.ready)); v.tint(R.id.ring, "brand");
        }
        v.text(R.id.ring_pct, none ? "—" : d.ready + "%", "ink");
        v.text(R.id.ring_lbl, d.s("ready"), "mute");

        /* last exam + tiles */
        if (d.lastN > 0) {
            v.text(R.id.last_lbl, d.s("last"), "mute");
            v.text(R.id.last_val, (d.lastPass ? d.s("pass") : d.s("fail")) + " · ⁦" + d.lastOk + "/" + d.lastN + "⁩", d.lastPass ? "ok" : "bad");
        }
        v.tint(R.id.t1_bg, "surf");
        v.tint(R.id.t2_bg, "surf");
        v.text(R.id.t1_val, d.passed + "/" + d.exams, "ink");
        v.text(R.id.t1_lbl, d.s("passed"), "mute");
        v.text(R.id.t2_val, d.best + "%", "ink");
        v.text(R.id.t2_lbl, d.s("best"), "mute");
        if (none) { v.gone(R.id.mcol); v.text(R.id.e_title, d.s("none"), "ink"); v.text(R.id.e_sub, d.s("noneS"), "mute"); }
        else v.gone(R.id.ebody);

        /* buttons */
        v.tint(R.id.b1_bg, "brand");
        v.tint(R.id.b1_ic, "bink");
        v.text(R.id.b1_tx, none ? d.s("first") : (key.equals("w_s22") ? d.s("exam") : d.s("start")), "bink");
        v.tint(R.id.b2_bg, "soft");
        v.tint(R.id.b2_ic, "brand");
        v.text(R.id.b2_tx, d.s("review") + " ⁦" + due + "⁩", "brand");
        if (none || due == 0) v.gone(R.id.b2);

        /* chart + sections */
        v.tint(R.id.ch_bg, "surf");
        v.text(R.id.ch_l, d.s("last10"), "mute");
        v.text(R.id.ch_r, d.s("line"), "mute");
        if (v.has(R.id.chart)) {
            if (d.hist.length == 0) v.gone(R.id.chbox);
            else {
                int cw = Math.round(inner * dens), ch = Math.round((key.equals("w_s44") ? 30 : 32) * dens);
                v.bitmap(R.id.chart, bars(cw, ch, d.hist, true, dens)); v.tint(R.id.chart, "brand");
                v.bitmap(R.id.chart_f, bars(cw, ch, d.hist, false, dens)); v.tint(R.id.chart_f, "bad");
                v.bitmap(R.id.chart_l, dash(cw, ch, dens)); v.tint(R.id.chart_l, "mute");
            }
        }
        v.tint(R.id.sx_bg, "surf");
        if (v.has(R.id.sxbox)) {
            int[] sb = {R.id.s1_bar, R.id.s2_bar, R.id.s3_bar}, st = {R.id.s1_tr, R.id.s2_tr, R.id.s3_tr}, sn = {R.id.s1_n, R.id.s2_n, R.id.s3_n}, sp = {R.id.s1_p, R.id.s2_p, R.id.s3_p};
            if (d.secN.length == 0) v.gone(R.id.sxbox);
            for (int i = 0; i < 3; i++) {
                if (i < d.secN.length) {
                    v.text(sn[i], d.secN[i], "mute");
                    v.text(sp[i], d.secP[i] + "%", "ink");
                    int bw = Math.round(Math.max(60, inner - 58 - 6 - 8 - 38) * dens), bh = Math.round(6 * dens);
                    v.bitmap(st[i], pill(bw, bh, 100, d.rtl)); v.tint(st[i], "track");
                    v.bitmap(sb[i], pill(bw, bh, d.secP[i], d.rtl)); v.tint(sb[i], d.secP[i] >= 80 ? "brand" : "warn");
                }
            }
        }

        /* small sizes */
        if (key.equals("w_s21")) {
            if (none) { v.gone(R.id.rbox); v.text(R.id.l1, d.s("firstS"), "mute"); v.text(R.id.v1, d.s("first"), "ink"); }
            else {
                v.gone(R.id.lbox);
                if (daysLeft > 0) { v.text(R.id.l1, d.s("inL"), "mute"); v.text(R.id.v1, d.at("daysTxt", daysLeft), "ink"); }
                else if (daysLeft == 0) { v.text(R.id.l1, d.s("ready"), "mute"); v.text(R.id.v1, d.s("today"), "brand"); }
                else { v.text(R.id.l1, d.s("last"), "mute"); v.text(R.id.v1, "⁦" + d.lastOk + "/" + d.lastN + "⁩", d.lastPass ? "ok" : "bad"); }
            }
        }
        if (key.equals("w_s22")) {
            if (none) { v.gone(R.id.chip); v.text(R.id.e_sub, d.s("noneS"), "mute"); }
            else if (daysLeft >= 0) v.gone(R.id.e_sub);
            else v.text(R.id.e_sub, d.s("last") + " · \u2066" + d.lastOk + "/" + d.lastN + "\u2069", d.lastPass ? "ok" : "bad");
        }
        if (key.equals("w_s41")) {
            v.tint(R.id.div, "line");
            if (none) {
                v.gone(R.id.div); v.gone(R.id.c2);
                v.text(R.id.l1, d.s("firstS"), "mute"); v.text(R.id.v1, d.s("first"), "ink");
            } else {
                v.text(R.id.l1, d.s("ready"), "mute"); v.text(R.id.v1, "⁦" + d.ready + "%⁩", "ink");
                if (daysLeft > 0) { v.text(R.id.l2, d.s("inL"), "mute"); v.text(R.id.v2, d.at("daysTxt", daysLeft), "ink"); }
                else if (daysLeft == 0) { v.text(R.id.l2, d.s("ready"), "mute"); v.text(R.id.v2, d.s("today"), "brand"); }
                else { v.text(R.id.l2, d.s("due"), "mute"); v.text(R.id.v2, d.at("dueTxt", due), "ink"); }
            }
        }

        /* taps */
        v.rv.setOnClickPendingIntent(android.R.id.background, open(ctx, "home", 1000 + wid));
        v.click(R.id.b1, open(ctx, d.j.has("v") ? "exam" : "home", 2000 + wid));
        v.click(R.id.b2, open(ctx, "review", 3000 + wid));
        return v.rv;
    }

    static PendingIntent open(Context ctx, String go, int code) {
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("drive961://widget/" + go));
        i.setClass(ctx, MainActivity.class);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /* ---------- drawings (white shapes, tinted by the widget so dark/light can switch instantly) ---------- */
    static Bitmap arc(int size, float stroke, int pct) {
        Bitmap b = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        if (pct <= 0) return b;
        Canvas c = new Canvas(b);
        Paint pt = new Paint(Paint.ANTI_ALIAS_FLAG);
        pt.setStyle(Paint.Style.STROKE); pt.setStrokeWidth(stroke); pt.setStrokeCap(Paint.Cap.ROUND); pt.setColor(Color.WHITE);
        float h = stroke / 2f + 1;
        RectF r = new RectF(h, h, size - h, size - h);
        if (pct >= 100) c.drawArc(r, 0, 360, false, pt); else c.drawArc(r, -90, 360f * pct / 100f, false, pt);
        return b;
    }
    static Bitmap bars(int w, int h, int[] vals, boolean passing, float dens) {
        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(b);
        Paint pt = new Paint(Paint.ANTI_ALIAS_FLAG); pt.setColor(Color.WHITE);
        float gap = 5 * dens, bw = (w - gap * 9) / 10f, r = 4 * dens;
        for (int i = 0; i < vals.length; i++) {
            if ((vals[i] >= 80) != passing) continue;
            int v = Math.max(4, Math.min(100, vals[i]));
            float x = i * (bw + gap), top = h - h * v / 100f;
            c.drawRoundRect(new RectF(x, top, x + bw, h + r), r, r, pt);
        }
        return b;
    }
    static Bitmap dash(int w, int h, float dens) {
        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(b);
        Paint ln = new Paint(Paint.ANTI_ALIAS_FLAG);
        ln.setStyle(Paint.Style.STROKE); ln.setStrokeWidth(1.5f * dens); ln.setColor(Color.argb(160, 255, 255, 255));
        ln.setPathEffect(new DashPathEffect(new float[]{4 * dens, 4 * dens}, 0));
        c.drawLine(0, h * 0.2f, w, h * 0.2f, ln);
        return b;
    }
    static Bitmap pill(int w, int h, int pct, boolean rtl) {
        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        if (pct <= 0) return b;
        Canvas c = new Canvas(b);
        Paint pt = new Paint(Paint.ANTI_ALIAS_FLAG); pt.setColor(Color.WHITE);
        float fw = Math.max(h, w * Math.min(100, pct) / 100f);
        c.drawRoundRect(rtl ? new RectF(w - fw, 0, w, h) : new RectF(0, 0, fw, h), h / 2f, h / 2f, pt);
        return b;
    }

    /* ---------- small helper around RemoteViews ---------- */
    static class V {
        final RemoteViews rv;
        final Set<Integer> ids = new HashSet<>();
        V(RemoteViews rv, int[] has) { this.rv = rv; if (has != null) for (int i : has) ids.add(i); }
        boolean has(int id) { return ids.contains(id); }
        Pal pl, pd; boolean sys, dk;
        void col(int id, String method, String role) {
            if (sys) rv.setColorInt(id, method, pl.get(role), pd.get(role));
            else rv.setInt(id, method, (dk ? pd : pl).get(role));
        }
        void tint(int id, String role) { if (has(id)) col(id, "setColorFilter", role); }
        void text(int id, String s, String role) { if (has(id)) { rv.setTextViewText(id, s == null ? "" : s); col(id, "setTextColor", role); } }
        void gone(int id) { if (has(id)) rv.setViewVisibility(id, View.GONE); }
        void visible(int id) { if (has(id)) rv.setViewVisibility(id, View.VISIBLE); }
        void bitmap(int id, Bitmap b) { if (has(id)) rv.setImageViewBitmap(id, b); }
        void click(int id, PendingIntent pi) { if (has(id)) rv.setOnClickPendingIntent(id, pi); }
    }

    /* ---------- colors ---------- */
    static class Pal {
        int card, surf, ink, mute, line, brand, bink, soft, ok, bad, track, warn;
        int get(String r) {
            switch (r) {
                case "card": return card; case "surf": return surf; case "ink": return ink; case "mute": return mute;
                case "line": return line; case "brand": return brand; case "bink": return bink; case "soft": return soft;
                case "ok": return ok; case "bad": return bad; case "track": return track; default: return warn;
            }
        }
        static int c(JSONObject o, String k, String def) {
            try { return Color.parseColor(o.optString(k, def)); } catch (Exception e) { return Color.parseColor(def); }
        }
        static Pal from(JSONObject o, boolean dark) {
            Pal p = new Pal();
            if (o == null) o = new JSONObject();
            p.card = c(o, "card", dark ? "#16262f" : "#ffffff");
            p.surf = c(o, "surf", dark ? "#1d303a" : "#eef2f5");
            p.ink = c(o, "ink", dark ? "#eff5f7" : "#14272f");
            p.mute = c(o, "mute", dark ? "#a7b8be" : "#586d76");
            p.line = c(o, "line", dark ? "#304751" : "#dde6ea");
            p.brand = c(o, "brand", dark ? "#72d9e1" : "#097c87");
            p.bink = c(o, "bink", dark ? "#08262b" : "#ffffff");
            p.soft = c(o, "soft", dark ? "#183a40" : "#e3f4f6");
            p.ok = c(o, "ok", dark ? "#7be1a7" : "#147a4b");
            p.bad = c(o, "bad", dark ? "#ff9db0" : "#b4233b");
            p.track = c(o, "track", dark ? "#2b4350" : "#e4eaee");
            p.warn = c(o, "warn", "#e9a23b");
            return p;
        }
    }

    /* ---------- data saved by the app ---------- */
    static class Data {
        JSONObject j, t;
        boolean rtl;
        int ready = -1, lastOk, lastN, passed, exams, best;
        boolean lastPass;
        int[] hist = new int[0], secP = new int[0];
        String[] secN = new String[0];
        String exDate = "";
        int[] dueDays = new int[0];

        static Data load(Context ctx) {
            Data d = new Data();
            SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            String s = sp.getString("data", null);
            try { d.j = s == null ? new JSONObject() : new JSONObject(s); } catch (Exception e) { d.j = new JSONObject(); }
            JSONObject j = d.j;
            String lang = j.optString("lang", Locale.getDefault().getLanguage());
            d.rtl = j.has("rtl") ? j.optBoolean("rtl") : "ar".equals(lang);
            d.t = j.optJSONObject("t");
            if (d.t == null) d.t = defaults("ar".equals(lang));
            d.ready = j.isNull("ready") ? -1 : j.optInt("ready", -1);
            JSONObject last = j.optJSONObject("last");
            if (last != null) { d.lastOk = last.optInt("ok"); d.lastN = last.optInt("n"); d.lastPass = last.optBoolean("pass"); }
            d.passed = j.optInt("passed"); d.exams = j.optInt("exams"); d.best = j.optInt("best");
            d.hist = ints(j.optJSONArray("hist"));
            d.dueDays = ints(j.optJSONArray("dueDays"));
            d.exDate = j.optString("exDate", "");
            JSONArray sec = j.optJSONArray("sec");
            if (sec != null) {
                d.secN = new String[sec.length()]; d.secP = new int[sec.length()];
                for (int i = 0; i < sec.length(); i++) { JSONArray a = sec.optJSONArray(i); if (a == null) continue; d.secN[i] = a.optString(0); d.secP[i] = a.optInt(1); }
            }
            return d;
        }
        static int[] ints(JSONArray a) {
            if (a == null) return new int[0];
            int[] r = new int[a.length()];
            for (int i = 0; i < r.length; i++) r[i] = a.optInt(i);
            return r;
        }
        static JSONObject defaults(boolean ar) {
            JSONObject o = new JSONObject();
            try {
                o.put("ready", ar ? "جاهزيتك" : "Readiness");
                o.put("none", ar ? "افتح 961Drive" : "Open 961Drive");
                o.put("noneS", ar ? "افتح التطبيق مرة لتظهر نتائجك هنا" : "Open the app once to see your results here");
                o.put("first", ar ? "افتح التطبيق" : "Open the app");
                o.put("firstS", "961Drive");
                o.put("start", ar ? "ابدأ امتحاناً" : "Start exam");
                o.put("exam", ar ? "امتحان" : "Exam");
            } catch (Exception ignored) {}
            return o;
        }
        String s(String k) { return t.optString(k, ""); }
        String at(String k, int i) {
            JSONArray a = j.optJSONArray(k);
            if (a == null || a.length() == 0) return String.valueOf(i);
            return a.optString(Math.max(0, Math.min(i, a.length() - 1)), String.valueOf(i));
        }
        boolean dark(Context ctx) {
            String m = j.optString("mode", "system");
            if ("dark".equals(m)) return true;
            if ("light".equals(m)) return false;
            return (ctx.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        }
        Pal pal(boolean dk) {
            JSONObject pal = j.optJSONObject("pal");
            return Pal.from(pal == null ? null : pal.optJSONObject(dk ? "dark" : "light"), dk);
        }
        static int today() {
            Calendar c = Calendar.getInstance();
            long ms = c.getTimeInMillis() + TimeZone.getDefault().getOffset(c.getTimeInMillis());
            return (int) Math.floor(ms / 86400000.0);
        }
        int daysLeft() {
            if (exDate == null || exDate.length() < 10) return -1;
            try {
                int y = Integer.parseInt(exDate.substring(0, 4)), m = Integer.parseInt(exDate.substring(5, 7)), dd = Integer.parseInt(exDate.substring(8, 10));
                Calendar c = Calendar.getInstance();
                c.clear();
                c.set(y, m - 1, dd, 12, 0, 0);
                long ms = c.getTimeInMillis() + TimeZone.getDefault().getOffset(c.getTimeInMillis());
                int ex = (int) Math.floor(ms / 86400000.0);
                int left = ex - today();
                return left < 0 ? -1 : left;
            } catch (Exception e) { return -1; }
        }
        int due() {
            int td = today(), n = 0;
            for (int x : dueDays) if (x <= td) n++;
            return n;
        }
    }
}
