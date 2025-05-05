import Link from 'next/link';

function OrganizationPhone() {
  return (
    <Link
      href="tel:8-495-783-48-50"
      className="text-[15px] lg:text-[20px] lg:leading-[24px] bg-iqBlueColor whitespace-nowrap inline-block text-transparent bg-clip-text xl:text-lg md:text-base sm:text-sm font-semibold font-interTight  hover:text-iqAccentColor transition-all duration-200"
    >
      8 495 783 48 50
    </Link>
  );
}
export default OrganizationPhone;
