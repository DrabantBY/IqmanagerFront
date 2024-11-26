import CardContent, { CardContentDataInterface } from "./CardContent";
import CardPlaceholder from "./CardPlaceholder";
import { isServer } from "../../../utils/isServer";
import { useRouter } from "next/router";
import { LocalesEnum } from "../../Modal/LanguageAndLocation/LanguageSelection";

interface Props {
  parentData: CardContentDataInterface;
  id?: number;
  categoryId?: number;
}

const PreviewCard = ({ parentData, id, categoryId }: Props) => {
  // if card has parent data, it means no fetching is needed;
  // otherwise fetches single post data: e.g. in FavoritesPage

  // const [wait, setWait] = useState(() => {
  //   if (parentData) {
  //     return false;
  //   }
  //   if (id && !isServer) {
  //     return true;
  //   }
  //   return false;
  // });

  // useEffect(() => {
  //   const time = 400;
  //   if (!isServer) {
  //     const timer = setTimeout(() => {
  //       setWait(false);
  //     }, time);
  //     return () => {
  //       clearTimeout(timer);
  //     };
  //   }
  // }, []);
  const router = useRouter();
  // const { data, isLoading, error } = useGetPostByIdQuery(
  //   { id: id, language: router.locale as LocalesEnum },
  //   {
  //     skip: !!(!id || parentData),
  //   }
  // );

  const formattedData: CardContentDataInterface = (() => {
    if (parentData) {
      return {
        currency: parentData.currency,
        id: parentData.id,
        like: parentData.like,
        name: parentData.name,
        price: parentData.price,
        stars: parentData.stars,
        zipImage: parentData.zipImage,
      };
    }
    // if (data) {
    //   return {
    //     currency: data.currency,
    //     id: data.id,
    //     like: data.like,
    //     name: data.name,
    //     price: data.price,
    //     stars: data.stars,
    //     zipImage: data.zipImage,
    //   };
    // }
    return null;
  })();
  return (
    <>
      {parentData ? (
        <CardContent
          categoryId={categoryId}
          data={formattedData}
          // data={parentData ? parentData : data ? data : null}
        />
      ) : (
        <CardPlaceholder id={id ? id : parentData ? parentData.id : 0} />
      )}
    </>
  );
};

export default PreviewCard;
