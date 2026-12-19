package com.jay.lebanesedriving;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.os.Build;
import android.os.Bundle;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;
import java.util.TimeZone;

/** v1.8.4: second home-screen widget — only the time left until your exam.
 *  Months + days or days only, following the "Count in months and days" switch in Settings.
 *  The app sends one text per "days left", so the widget stays right every day without opening the app. */
public class CountdownWidget extends AppWidgetProvider {

    static final int[] IDS = {R.id.bg, R.id.logo_bg, R.id.logo, R.id.cd_lbl, R.id.cd_big, R.id.cd_sub};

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
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, CountdownWidget.class));
        for (int id : ids) render(ctx, mgr, id);
    }

    /** whole days from today to the exam date (negative = it has passed, Integer.MIN_VALUE = no date) */
    static int daysTo(String ex) {
        if (ex == null || ex.length() < 10) return Integer.MIN_VALUE;
        try {
            int y = Integer.parseInt(ex.substring(0, 4)), m = Integer.parseInt(ex.substring(5, 7)), dd = Integer.parseInt(ex.substring(8, 10));
            Calendar c = Calendar.getInstance();
            c.clear();
            c.set(y, m - 1, dd, 12, 0, 0);
            long ms = c.getTimeInMillis() + TimeZone.getDefault().getOffset(c.getTimeInMillis());
            return (int) Math.floor(ms / 86400000.0) - DriveWidget.Data.today();
        } catch (Exception e) { return Integer.MIN_VALUE; }
    }

    static void render(Context ctx, AppWidgetManager mgr, int id) {
        String pkg = ctx.getPackageName();
        try {
            DriveWidget.Data d = DriveWidget.Data.load(ctx);
            DriveWidget.V v = new DriveWidget.V(new RemoteViews(pkg, d.rtl ? R.layout.w_cd_r : R.layout.w_cd_l), IDS);
            v.pl = d.pal(false); v.pd = d.pal(true); v.dk = d.dark(ctx);
            v.sys = "system".equals(d.j.optString("mode", "system")) && Build.VERSION.SDK_INT >= 31;
            v.tint(R.id.bg, "card");
            v.tint(R.id.logo_bg, "brand");
            v.tint(R.id.logo, "bink");

            JSONObject cd = d.j.optJSONObject("cd");
            if (cd == null) cd = new JSONObject();
            int n = daysTo(d.exDate);
            String go = "home";

            if (n == Integer.MIN_VALUE) {
                /* no exam date yet: tap opens the date picker */
                v.text(R.id.cd_lbl, "961Drive", "mute");
                v.text(R.id.cd_big, cd.optString("none", d.rtl ? "موعد امتحانك" : "Your exam date"), "ink");
                v.text(R.id.cd_sub, cd.optString("noneS", d.rtl ? "اضغط لاختيار التاريخ" : "Tap to pick the date"), "mute");
                go = "date";
            } else {
                String big;
                if (n < 0) big = cd.optString("past", "");
                else if (n == 0) big = cd.optString("today", "");
                else if (n == 1) big = cd.optString("tomorrow", "");
                else {
                    JSONArray a = cd.optJSONArray("txt");
                    big = (a != null && n < a.length()) ? a.optString(n, String.valueOf(n)) : String.valueOf(n);
                }
                v.text(R.id.cd_lbl, cd.optString("lbl", "961Drive"), "mute");
                v.text(R.id.cd_big, big, n <= 0 ? "ok" : "brand");
                v.text(R.id.cd_sub, cd.optString("date", ""), "mute");
            }
            v.rv.setOnClickPendingIntent(android.R.id.background, DriveWidget.open(ctx, go, 5000 + id));
            mgr.updateAppWidget(id, v.rv);
        } catch (Exception e) {
            try { mgr.updateAppWidget(id, new RemoteViews(pkg, R.layout.w_loading)); } catch (Exception ignored) {}
        }
    }
}
