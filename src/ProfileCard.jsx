function ProfileCard({name,role,image}){
    return(
        <div className="max-w-sm bg-gray-800 border border-gray-700 rounded-lg shadow-md p-6 text-center hover:shadow-blue-500/40 transition duration-300">
          <img
            src={image}
            alt={name}
            className="w-24 h-24 rounded-full mx-auto mb-3 object-cover border-4 border-blue-500 hover:scale-105 transition-transform duration-300"
            />
            <h2 className="text-xl font-semibold text-white">{name}</h2>
            <p className="text-gray-400">{role}</p>
            <button className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
            View Profile
</button>


        </div>
    );
}
export default ProfileCard;