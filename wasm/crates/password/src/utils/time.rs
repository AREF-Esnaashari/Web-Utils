pub struct Time;

impl Time {
    pub fn format_time(seconds: f64) -> String {
        if seconds < 1.0 {
            return "Instantly".to_string();
        }
        if seconds < 60.0 {
            return format!("{:.0} seconds", seconds);
        }
        let minutes = seconds / 60.0;
        if minutes < 60.0 {
            return format!("{:.0} minutes", minutes);
        }
        let hours = minutes / 60.0;
        if hours < 24.0 {
            return format!("{:.0} hours", hours);
        }
        let days = hours / 24.0;
        if days < 365.0 {
            return format!("{:.0} days", days);
        }
        let years = days / 365.0;
        if years < 100.0 {
            return format!("{:.0} years", years);
        }
        if years < 1000.0 {
            return format!("{:.0} centuries", years / 100.0);
        }
        "Millions of years".to_string()
    }
}
