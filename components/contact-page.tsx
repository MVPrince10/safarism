/* eslint-disable @next/next/no-img-element -- one photo, sized ahead */
import { t, type Lang } from "@/lib/words";
import Back from "./back";
import ContactForm from "./contact-form";
import { Visit } from "./door";
import Header from "./header";
import { Icon } from "./icons";
import { Call } from "./links";

export default function ContactPage({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} path="contact" />
      <main className="front">
        <div className="wrap two">
          <Back lang={lang} />
          <section className="plate">
            <h1>{t(lang, "write_us")}</h1>
            <p className="note">{t(lang, "write_intro")}</p>
            <Call lang={lang} full />
            <ContactForm icon={<Icon name="write" />} call={<Call lang={lang} full />} words={{
              name: t(lang, "form_your_name"), email: t(lang, "form_email"), message: t(lang, "form_message"), send: t(lang, "send"),
              sending: t(lang, "sending"), sent: t(lang, "sent"), thanks: t(lang, "sent_thanks"), error: t(lang, "error_send"),
            }} />
          </section>
          <Visit lang={lang} write={false} />
          <section className="plate inside">
            <img src="/photos/inside-800.webp" alt={t(lang, "photo_alt")} width={800} height={533} loading="lazy" />
            <div>
              <h2>{t(lang, "come_in")}</h2>
              <p>{t(lang, "about_store")}</p>
              <p>{t(lang, "about_ask")}</p>
              <p>{t(lang, "about_call")}</p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
