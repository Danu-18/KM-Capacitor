import Image from "next/image";
import Link from "next/link";
import imageDefault from "../../public/images/MaskGroup.png";

const CardListItem = ({ item, cardType = "", linkSlug = "/" }) => {
  let content = "";
  const image_url = item.image_url ? item.image_url : imageDefault;
  const subjectId = item.subject_id;

  // console.log(item);
  switch (cardType) {
    case "image-bg":
      content = (
        <Link
          className={`flex rounded-lg overflow-hidden shadow-lg relative bg-km-textBackColor hover:bg-[length:110%_110%] ease-in duration-300 bg-[length:100%_100%] bg-center`}
          style={{
            backgroundImage: "url(" + image_url + ")",
            flexGrow: 1,
            backgroundRepeat: "no-repeat",
            height: "20rem",
          }}
          href={`/${linkSlug}/${item.id}`}
        >
          <div
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.8)",
            }}
          />

          <div className="px-6 py-4 z-10 text-gray-200 self-end ">
            <div className="font-bold text-xl mb-2">{item.name}</div>
            <p className=" text-sm">{item.description}</p>
          </div>
        </Link>
      );
      break;
    case "arena":
      content = (
        <Link
          className="flex rounded-lg overflow-hidden shadow-lg relative  flex-col bg-km-textBackColor group"
          style={{ flexGrow: 1 }}
          href={`/${linkSlug}/${item.id}`}
        >
          <Image
            className="w-full group-hover:scale-110 ease-in duration-300"
            src={image_url}
            alt={item.name}
            width={500}
            height={500}
          />

          <div className="px-6 py-4 z-10 absolute bottom-10 left-10 right-10 bg-km-sliderBackColor rounded-md">
            <div className="font-bold text-xl mb-2 text-km-fontColorLight">
              {item.name}
            </div>

            <p className="text-km-fontColorDark text-sm">{item.description}</p>
          </div>
        </Link>
      );
      break;
    case "horizontal":
      content = (
        <Link
          className="flex rounded-lg overflow-hidden shadow-lg relative   bg-km-textBackColor group"
          style={{ flexGrow: 1 }}
          href={`/${linkSlug}/${item.id}`}
        >
          <Image
            className="w-full group-hover:scale-110 ease-in duration-300"
            src={image_url}
            alt={item.name}
            // width={500}
            // height={500}
          />

          <div className="px-6 py-4 z-10 ">
            <div className="font-bold text-xl mb-2 text-km-fontColorLight">
              {item.name}
            </div>
            <p className="text-km-fontColorDark text-sm line-clamp-4">
              {item.description}
            </p>
          </div>
        </Link>
      );
      break;

    default:
      content = (
        <Link
          className="flex flex-col rounded-lg overflow-hidden shadow-lg bg-km-textBackColor h-full"
          style={{ flexGrow: 1 }}
          href={`/${linkSlug}/${item.id}`}
        >
          <div className="relative w-full h-64">
            <Image
              src={image_url}
              alt={item.name}
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-300"
            />
          </div>
          {/* {console.log(item)} */}
          <div className="flex flex-col justify-between flex-grow px-6 py-4 z-10 text-center">
            <div className="font-bold text-xl mb-2 text-km-fontColorLight">
              {item.name}
            </div>

            <p className="text-sm text-km-fontColorDark line-clamp-3">
              {item.description}
            </p>
          </div>
        </Link>
      );
      break;
  }

  return content;
};

export default CardListItem;
