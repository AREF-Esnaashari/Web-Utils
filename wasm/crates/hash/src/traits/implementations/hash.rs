use digest::Digest;
use md5::Md5;
use ripemd::Ripemd160;
use sha1::Sha1;
use sha2::{Sha224, Sha256, Sha384, Sha512};
use sha3::{Sha3_224, Sha3_256, Sha3_384, Sha3_512};
use crate::traits::HashTrait;

pub struct Hash;

impl HashTrait for Hash {
    fn digest_bytes(algo: &str, input: &[u8]) -> Vec<u8> {
        match algo {
            "MD5" => Md5::digest(input).to_vec(),
            "SHA-1" => Sha1::digest(input).to_vec(),
            "SHA-224" => Sha224::digest(input).to_vec(),
            "SHA-256" => Sha256::digest(input).to_vec(),
            "SHA-384" => Sha384::digest(input).to_vec(),
            "SHA-512" => Sha512::digest(input).to_vec(),
            "SHA3-224" => Sha3_224::digest(input).to_vec(),
            "SHA3-256" => Sha3_256::digest(input).to_vec(),
            "SHA3-384" => Sha3_384::digest(input).to_vec(),
            "SHA3-512" => Sha3_512::digest(input).to_vec(),
            "RIPEMD-160" => Ripemd160::digest(input).to_vec(),
            "BLAKE3" => blake3::hash(input).as_bytes().to_vec(),
            _ => Vec::new(),
        }
    }

    fn compute_hash(algo: &str, text: &str) -> String {
        let bytes = Self::digest_bytes(algo, text.as_bytes());
        if bytes.is_empty() {
            String::new()
        } else {
            hex::encode(bytes)
        }
    }
}
