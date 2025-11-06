import ProfileCard from "./ProfileCard";
import hodanImage from "./assets/hodan.jpg";

function App(){
  return(
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center gap-6 p-8">
     <h1 className="text-3xl font-bold text-blue-400 mb-4">
      Day 2 : React Props & Components

     </h1>
     <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-6">
      <ProfileCard
      name="Hodan Ibra "
      role="Mern Stack Dev"
      image={hodanImage}
/>

       <ProfileCard
          name="Mare Ibra"
          role="Data scientist"
          image={hodanImage}
        />
         <ProfileCard
          name="Nadoh Ibra"
          role="Data engineer"
          image={hodanImage}
        />
     </div>
    </div>
  );
}
export default App;