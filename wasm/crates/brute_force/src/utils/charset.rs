pub struct Charset;

impl Charset {
    pub fn index_to_password(mut idx: u64, charset: &[char]) -> String {
        let base = charset.len() as u64;
        let mut length = 1;
        let mut max_for_length = base;

        while idx >= max_for_length {
            idx -= max_for_length;
            length += 1;
            max_for_length = max_for_length.checked_mul(base).unwrap_or(u64::MAX);
        }

        let mut result = String::with_capacity(length);
        for _ in 0..length {
            let remainder = (idx % base) as usize;
            result.push(charset[remainder]);
            idx /= base;
        }

        result.chars().rev().collect()
    }
}
