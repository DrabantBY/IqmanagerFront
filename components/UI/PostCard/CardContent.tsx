import { HeartIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useLikeButton } from "../../../hooks/userActions/useLikeButton";
import { toggleModalOn } from "../../../store/Modal/modalSlice";
import {
  selectedEventSlice,
  setSelectedEventId,
} from "../../../store/SelectedEvent/selectedEventSlice";
import { AppState } from "../../../store/store";
import {
  CurrencyEnum,
  getCurrencyIcon,
} from "../../../utils/currency/getCurrencyIcon";
import fallbackBase64Img from "../../../utils/fallbackBase64Img";
import truncateString from "../../../utils/strings/truncateString";
import { LocalesEnum } from "../../Modal/LanguageAndLocation/LanguageSelection";
import FancyBtn from "../Buttons/FancyBtn";
import AspectImage from "../Images/AspectImage";
import RatingContainer from "./RatingContainer";

export interface CardContentDataInterface {
  id: number;
  name: string;
  zipImage: string;
  price: number;
  like: boolean;
  stars: number;
  currency: CurrencyEnum;
}

interface Props {
  data: CardContentDataInterface;
  categoryId?: number;
}

const CardContent = ({ data, categoryId }: Props) => {
  const { handleLikeClick } = useLikeButton();
  const locale = useRouter().locale;
  const { t } = useTranslation("common");

  const dispatch = useDispatch();
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);

  const header = useSelector((state: AppState) => state.header);
  const postInFavorites = header.data.favoritesIds.includes(data.id);

  const handleToggleOrderModal = () => {
    if (data.id !== selectedEvent.id) {
      dispatch(selectedEventSlice.actions.reset());
    }
    dispatch(setSelectedEventId(data.id));
    dispatch(toggleModalOn("ORDER"));
  };

  const linkURL = `/post/${data.id}${
    categoryId ? `?id_category=${categoryId}` : ""
  }`;
  return (
    <div
      className={`relative animate-fadein group flex flex-col w-full h-auto  `}
    >
      <>
        <Link href={linkURL}>
          <a className="w-full h-auto">
            <AspectImage style="rounded-xl overflow-hidden shadow-md relative">
              <Image
                blurDataURL={fallbackBase64Img}
                alt={`${data.name} image`}
                src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${data.zipImage}`}
                layout="fill"
                objectFit="cover"
                className="animate-fadein"
              />
            </AspectImage>
          </a>
        </Link>
        {/* BODY */}
        <div className="flex py-3 px-2  text-sm flex-col justify-between w-full h-full ">
          <div className="w-full font-medium mb-2">
            <div className="h-fit float-right -translate-y-[6px] w-auto justify-start flex items-start text-sky-500/40 hover:text-sky-500 ">
              <div className="flex items-center  justify-center text-yellow-600/70 top-0 left-0 h-auto w-auto">
                <RatingContainer stars={data.stars} like={data.like} />
              </div>
            </div>
            <Link href={linkURL}>
              <a className="w-fit">
                <h3 className="cursor-pointer w-fit">
                  {truncateString(data.name, 120)}
                </h3>
              </a>
            </Link>
          </div>
          {/* PRICE AND NUMBER */}
          <div>
            <div className={`flex w-full justify-between items-center mb-2`}>
              <div className="min-w-max text-base font-medium text-slate-500/80 ">
                <span className="text-base text-slate-700">{data.price}</span>
                {getCurrencyIcon(data.currency)}&nbsp;
                {locale !== LocalesEnum.ru && data.currency === CurrencyEnum.RUB
                  ? `(${data.currency})`
                  : ""}
              </div>
              {
                <div className="flex items-baseline text-sm text-slate-500/80 ">
                  {t("number")}:&nbsp;<span>{data.id}</span>
                </div>
              }
            </div>
            <div className="flex justify-between items-center">
              <HeartIcon
                onClick={() => {
                  handleLikeClick(data.id);
                }}
                className={`shrink-0 transition-all ${
                  postInFavorites
                    ? "fill-rose-500 text-rose-500/80"
                    : " hover:text-rose-400 fill-transparent text-slate-500/80"
                } active:scale-110 active:-translate-y-[2px] h-7 w-7 float-right cursor-pointer transition-all duration-75 `}
              />

              <div className="w-fit">
                <FancyBtn
                  onClick={handleToggleOrderModal}
                  title={t("order-verb")}
                />
              </div>
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default CardContent;
