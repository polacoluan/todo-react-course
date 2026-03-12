import "./App.css";
import Icon from "./components/icon";
import Text from "./components/text";
import TrashIcon from "./assets/icons/trash.svg?react";

export default function App() {
  return (
    <>
      <div className="flex flex-col">
        <Text variant={"body-sm-bold"} className="text-pink-base">
          Olá Mundo
        </Text>
      </div>
      <div className="flex gap-1">
        <Icon svg={TrashIcon} className="fill-green-base" animate />
      </div>
    </>
  );
}
