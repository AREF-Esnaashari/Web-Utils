use rand::seq::SliceRandom;

use crate::traits::PasswordTrait;
use crate::types::StrengthResult;
use crate::utils::Time;

pub struct Password;

impl PasswordTrait for Password {
    fn generate_password(
        length: usize,
        use_upper: bool,
        use_lower: bool,
        use_numbers: bool,
        use_symbols: bool,
    ) -> String {
        let mut chars: Vec<char> = Vec::new();
        if use_upper {
            chars.extend("ABCDEFGHIJKLMNOPQRSTUVWXYZ".chars());
        }
        if use_lower {
            chars.extend("abcdefghijklmnopqrstuvwxyz".chars());
        }
        if use_numbers {
            chars.extend("0123456789".chars());
        }
        if use_symbols {
            chars.extend("!@#$%^&*()-_=+[]{}|;:',.<>?/".chars());
        }
        if chars.is_empty() {
            return String::new();
        }

        let mut rng = rand::thread_rng();
        let mut password = String::with_capacity(length);
        for _ in 0..length {
            password.push(*chars.choose(&mut rng).unwrap());
        }
        password
    }

    fn generate_passphrase(words_str: &str, num_words: usize, separator: &str) -> String {
        let words: Vec<&str> = words_str
            .lines()
            .map(str::trim)
            .filter(|w| !w.is_empty())
            .collect();
        if words.is_empty() {
            return String::new();
        }

        let mut rng = rand::thread_rng();
        let mut phrase = Vec::with_capacity(num_words);
        for _ in 0..num_words {
            phrase.push(*words.choose(&mut rng).unwrap());
        }
        phrase.join(separator)
    }

    fn check_password_strength(password: &str, hashes_per_second: f64) -> StrengthResult {
        let length = password.chars().count();
        let mut pool_size = 0;
        if password.chars().any(|c| c.is_ascii_lowercase()) {
            pool_size += 26;
        }
        if password.chars().any(|c| c.is_ascii_uppercase()) {
            pool_size += 26;
        }
        if password.chars().any(|c| c.is_ascii_digit()) {
            pool_size += 10;
        }
        if password.chars().any(|c| !c.is_ascii_alphanumeric()) {
            pool_size += 32;
        }

        if pool_size == 0 {
            return StrengthResult::new(0.0, 0.0, "0 seconds".to_string(), String::new());
        }

        let mut entropy = (length as f64) * (pool_size as f64).log2();
        let mut warnings = Vec::new();
        let chars: Vec<char> = password.chars().collect();
        let mut repeated_count = 0;
        let mut sequential_count = 0;

        for i in 1..chars.len() {
            let curr = chars[i] as i32;
            let prev = chars[i - 1] as i32;
            if curr == prev {
                repeated_count += 1;
            } else if (curr - prev).abs() == 1 {
                sequential_count += 1;
            }
        }

        if repeated_count > 2 {
            entropy *= 0.7;
            warnings.push("High number of repeated characters detected.");
        }
        if sequential_count > 2 {
            entropy *= 0.8;
            warnings.push("Sequential characters detected (e.g. 1234, abcd).");
        }
        if length < 8 {
            warnings.push("Password is too short. Aim for at least 12 characters.");
        }

        let combinations = 2.0_f64.powf(entropy);
        let seconds = combinations / hashes_per_second;

        StrengthResult::new(entropy, seconds, Time::format_time(seconds), warnings.join("|"))
    }

    fn check_if_leaked(password: &str, file_content: &str) -> bool {
        file_content.lines().any(|line| line.trim_end() == password)
    }
}
