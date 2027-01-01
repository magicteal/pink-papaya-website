"use client";

import { Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import FeatureList from "@/components/ui/FeatureList";

export default function ContactChannels({
  phone = "+91 9226591522",
  email = "reservations@pinkpapayastays.com",
  whatsappText = "Start a chat for quick support.",
  whatsappUrl = "https://wa.me/919226591522",
}: {
  phone?: string;
  email?: string;
  whatsappText?: string;
  whatsappUrl?: string;
}) {
  const items = [
    phone && { icon: Phone, title: "Phone", body: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    email && { icon: Mail, title: "Email", body: email, href: `mailto:${email}` },
    whatsappUrl && {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      body: whatsappText,
      meta: "Message us now",
      href: whatsappUrl,
      external: true,
    },
  ].filter(Boolean) as React.ComponentProps<typeof FeatureList>["items"];

  return <FeatureList className="mt-8" numbered={false} size="sm" items={items} />;
}
