import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input";

const ProdoctPage = () => {
  return (
    <div className="p-5 border border-green-600 rounded-xl space-y-1">
      <h1 className="text-slate-600">product page</h1>
      <Button className="rounded-2xl">link</Button>
    <Input className="rounded-3xl" placeholder="produto"></Input>


    </div>
  );
};

export default ProdoctPage;