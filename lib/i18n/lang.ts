import type { Locale } from "@/lib/i18n";
import ar from "@/lang/ar.json";
import bn from "@/lang/bn.json";
import cs from "@/lang/cs.json";
import da from "@/lang/da.json";
import de from "@/lang/de.json";
import el from "@/lang/el.json";
import en from "@/lang/en.json";
import es from "@/lang/es.json";
import fa from "@/lang/fa.json";
import fi from "@/lang/fi.json";
import fr from "@/lang/fr.json";
import gu from "@/lang/gu.json";
import he from "@/lang/he.json";
import hi from "@/lang/hi.json";
import hu from "@/lang/hu.json";
import id from "@/lang/id.json";
import it from "@/lang/it.json";
import ja from "@/lang/ja.json";
import kn from "@/lang/kn.json";
import ko from "@/lang/ko.json";
import ml from "@/lang/ml.json";
import mr from "@/lang/mr.json";
import ms from "@/lang/ms.json";
import ne from "@/lang/ne.json";
import nl from "@/lang/nl.json";
import no from "@/lang/no.json";
import pa from "@/lang/pa.json";
import pl from "@/lang/pl.json";
import pt from "@/lang/pt.json";
import ro from "@/lang/ro.json";
import ru from "@/lang/ru.json";
import sv from "@/lang/sv.json";
import sw from "@/lang/sw.json";
import ta from "@/lang/ta.json";
import te from "@/lang/te.json";
import th from "@/lang/th.json";
import tl from "@/lang/tl.json";
import tr from "@/lang/tr.json";
import uk from "@/lang/uk.json";
import ur from "@/lang/ur.json";
import vi from "@/lang/vi.json";
import zh from "@/lang/zh.json";

/** The UI strings, shaped like lang/en.json's "messages". Every language has the same keys. */
export type Messages = typeof en.messages;

/**
 * One language's translations, stored in lang/<locale>.json.
 * - messages: UI text, looked up with translate("group.key").
 * - toolNames: whole tool names ("Quick Draw" → "Dibujo rápido").
 * - toolWords: single words used to translate the other tool names word by word.
 * - pages: title and description per indexed page path; missing pages fall back to English.
 */
export type LangFile = {
    messages: Messages;
    toolNames: Record<string, string>;
    toolWords: Record<string, string>;
    pages: Record<string, { title: string; description: string }>;
};

export const LANG = {
    ar, bn, cs, da, de, el, en, es, fa, fi, fr, gu, he, hi, hu, id, it, ja, kn, ko, ml,
    mr, ms, ne, nl, no, pa, pl, pt, ro, ru, sv, sw, ta, te, th, tl, tr, uk, ur, vi, zh,
} as Record<Locale, LangFile>;
