import Link from 'next/link';

function OrganizationPhone() {
  return (
    <Link
      href="tel:+88007758566"
      className="roistat-phone text-[15px] xl:text-[20px] xl:leading-[24px] bg-iqBlueColor whitespace-nowrap inline-block text-transparent bg-clip-text xl:text-lg md:text-base sm:text-sm font-semibold font-interTight  hover:text-iqAccentColor transition-all duration-200"
    >
      8 800 775 85 66
    </Link>
  );
}
export default OrganizationPhone;
