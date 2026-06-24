const NotFound = () => {


return (


<div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">


<div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md">


<h1 className="text-7xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

404

</h1>



<h2 className="text-3xl font-bold mt-5 text-gray-900">

Page Not Found

</h2>



<p className="text-gray-600 mt-4">

The page you are looking for does not exist or has been moved.

</p>



<a

href="/"

className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"

>

Go Home 🚀

</a>



</div>


</div>


);


};


export default NotFound;