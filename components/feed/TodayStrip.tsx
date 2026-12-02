import { dailyPicks } from "@/lib/daily";
import { describeWeather, formatTemp, getCampusWeather } from "@/lib/weather";
import { WeatherIcon } from "@/components/weather/WeatherIcon";

/** Phone-only strip above the feed: the weather now and today's quote. The full widgets stay in the sidebar on wide screens. */
export async function TodayStrip() {
  const forecast = await getCampusWeather();
  const { quote } = dailyPicks();
  return (
    <section aria-label="Today on campus" className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-sm lg:hidden">
      {forecast && (
        <div className="flex shrink-0 items-center gap-2">
          <WeatherIcon code={forecast.now.code} isDay={forecast.now.isDay} size={28} className="text-brand-ink" />
          <p className="text-xl font-extrabold text-ink">{formatTemp(forecast.now.temp)}<span className="sr-only">C, {describeWeather(forecast.now.code).label}</span></p>
        </div>
      )}
      <p className="min-w-0 flex-1 line-clamp-2 border-l border-line-soft pl-3 text-sm text-ink-2">“{quote.text}” <span className="text-ink-muted">— {quote.by}</span></p>
    </section>
  );
}
