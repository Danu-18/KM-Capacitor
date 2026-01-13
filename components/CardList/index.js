import CardListItem from "../CardListItem";
import Skeleton from "../Skeleton";

const CardList = ({
  dataList,
  cardType,
  linkSlug = "/",
  loading = true,
  loadingTileCount = 4,
}) => {
  let renderedlist = [];
  if (dataList && loading == false) {
    renderedlist = dataList.map((item) => {
      return (
        <CardListItem
          item={item}
          key={item.id}
          cardType={cardType}
          linkSlug={linkSlug}
        />
      );
    });
  } else if (loading == true) {
    for (let i = 1; i <= loadingTileCount; i++) {
      renderedlist.push(<Skeleton key={i} skeletonSize="w-full h-96" />);
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-5">
      {renderedlist}
    </div>
  );
};

export default CardList;
