import { Mail, MessageCircle, MapPin, Phone } from 'lucide-react';
import { WHATSAPP_LINK_NUMBER, WHATSAPP_DISPLAY_NUMBER } from '@/lib/constants';

export function Contact() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Get in touch with ChiFy
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Questions, feedback or partnerships? We're always happy to hear from you.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-3">
          <ContactCard
            icon={<Mail className="h-6 w-6" />}
            title="Email us"
            value="info@chify.com.ng"
            href="mailto:info@chify.com.ng"
            tone="primary"
          />
          <ContactCard
            icon={<MessageCircle className="h-6 w-6" />}
            title="WhatsApp"
            value={WHATSAPP_DISPLAY_NUMBER}
            href={`https://wa.me/${WHATSAPP_LINK_NUMBER}`}
            tone="accent"
          />
          <ContactCard
            icon={<MapPin className="h-6 w-6" />}
            title="Location"
            value="Asaba + Environs"
            tone="primary"
          />
        </div>

        <div className="mx-auto mt-10 flex max-w-4xl items-center justify-center gap-2 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-600">
          <Phone className="h-4 w-4 text-primary-600" />
          Serving Asaba + Environs — your errands, our priority.
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  value,
  href,
  tone,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
  tone: 'primary' | 'accent';
}) {
  const colors =
    tone === 'primary'
      ? 'bg-primary-50 text-primary-700'
      : 'bg-accent-50 text-accent-600';
  const Wrapper = href ? 'a' : 'div';
  return (
    <Wrapper
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="group flex flex-col items-center rounded-3xl border border-neutral-200 bg-white p-7 text-center transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${colors}`}>
        {icon}
      </div>
      <h3 className="mt-4 font-bold text-neutral-900">{title}</h3>
      <p className="mt-1 text-sm text-neutral-600 group-hover:text-primary-700">{value}</p>
    </Wrapper>
  );
}
