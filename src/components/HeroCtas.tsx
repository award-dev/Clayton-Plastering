import Link from "next/link";

import { business, smsHref, telHref } from "@/data/business";

import { PhoneIcon, TextIcon } from "./Icons";

/** Call / text / estimate buttons for the top of service and town pages. The text message is pre-filled for the page. */
export function HeroCtas({ textBody }: { textBody: string }) {
  return (
    <>
      <div className="mt-7 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
        <a href={telHref} className="btn btn-primary text-[1.0625rem]">
          <PhoneIcon />
          Call {business.phone}
        </a>
        <a href={smsHref(textBody)} className="btn btn-ghost text-[1.0625rem]">
          <TextIcon />
          Text a photo
        </a>
        <Link href="/contact" className="btn btn-ghost text-[1.0625rem]">
          Free estimate form
        </Link>
      </div>
      <p className="mt-4 text-[0.9375rem] text-muted">
        Free estimates · Fully insured · {business.hoursShort}
      </p>
    </>
  );
}
