import { Popover, Transition } from "@headlessui/react";
import { useTranslation } from "next-i18next";
import Link from "next/link";

interface Props {
  userName: string;
}
const UserPopup = ({ userName }: Props) => {
  // const btnRef = useRef<HTMLButtonElement>(null);
  // const [isShowing, setIsShowing] = useState(false);
  const { t } = useTranslation("common");
  return (
    <Popover className="relative z-10">
      <Popover.Button
        className={
          " h-full w-auto px-3 py-2 text-glow-yellow hover:bg-yellow-50/30 transition-all rounded-full"
        }
        // onClick={() => setIsShowing((isShowing) => !isShowing)}
        // ref={btnRef}
      >
        {userName}
      </Popover.Button>

      <Transition
        // show={isShowing}
        enter="transition duration-100 ease-out "
        enterFrom="transform scale-95 opacity-0"
        enterTo="transform scale-100 opacity-100 "
        leave="transition duration-75 ease-out"
        leaveFrom="transform scale-100 opacity-100 "
        leaveTo="transform scale-95 opacity-0"
      >
        <Popover.Panel className="absolute cursor-default p-4 -left-[100%] translate-y-4 flex flex-col items-center justify-end h-auto w-52 rounded-md bg-white shadow-xl ">
          {({ close }) => (
            <Link href="/clientoffice" passHref>
              <button
                onClick={() => {
                  close();
                }}
                className="py-3 px-5 w-full text-sm shadow-sm bg-slate-50 hover:bg-slate-100 transition-colors text-black rounded-lg font-medium"
              >
                {t("client-office")}
              </button>
            </Link>
          )}
        </Popover.Panel>
      </Transition>
    </Popover>
  );
};

export default UserPopup;
