import { Bagitem } from "../components/bagitem";
import { BagSummary } from "../components/bagsummary";
import { useSelector } from "react-redux";

const Bag = () => {
  const bagitems = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);

  const finalitems = items.filter((item) => {
    const itemindex = bagitems.indexOf(item.id);
    return itemindex >= 0;
  });

  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalitems.map((item) => (
            <Bagitem item={item} />
          ))}
        </div>
        <BagSummary />
      </div>
    </main>
  );
};

export default Bag;
