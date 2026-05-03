import Contact_form from "@/components/Contact_form";

export default async function Home() {


  return (
    <div className="text-center my-5 gap-5 flex flex-col">
      <h1 className="text-4xl">Server Action Demo</h1>
      <h1>Contact from with Mongodb</h1>
       <div>
       <Contact_form />
       </div>
    </div>
  );
}
