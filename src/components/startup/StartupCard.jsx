import { Link } from "react-router-dom";

import { FaRocket, FaUserTie } from "react-icons/fa";



const StartupCard = ({ startup }) => {



return (



<div

className="

group

bg-white

rounded-3xl

shadow-md

p-7

border

border-gray-100

hover:shadow-2xl

hover:-translate-y-2

transition-all

duration-300

"

>







<div className="flex items-start gap-4">





<div

className="

w-16

h-16

rounded-2xl

bg-gradient-to-br

from-blue-500

to-purple-600

flex

items-center

justify-center

text-white

text-3xl

shadow

"

>

<FaRocket/>

</div>







<div>


<h2

className="

text-2xl

font-bold

text-gray-900

group-hover:text-blue-600

transition

"

>

{startup.name}

</h2>






<span

className="

inline-block

mt-3

bg-blue-100

text-blue-700

px-4

py-1

rounded-full

text-sm

font-semibold

"

>

{startup.category}

</span>





</div>





</div>









<p

className="

text-gray-600

mt-6

leading-relaxed

"

>

{startup.description}

</p>









<div className="mt-6">


<h3 className="font-bold text-gray-800">

Required Skills

</h3>





<div className="flex flex-wrap gap-2 mt-3">


{

startup.skills?.map((skill,index)=>(


<span

key={index}

className="

bg-gray-100

text-gray-700

px-3

py-1

rounded-full

text-sm

"

>

{skill}

</span>


))


}



</div>


</div>









<div

className="

mt-6

flex

items-center

gap-2

text-gray-500

text-sm

"

>


<FaUserTie/>





<span>

Created by:

</span>






<span className="font-semibold text-gray-800">


{

startup.founder?.name || "Founder"

}



</span>





</div>









<div className="flex gap-3 mt-7">





<Link

to={`/startup/${startup._id}`}


className="

flex-1

text-center

bg-blue-600

hover:bg-blue-700

text-white

py-3

rounded-xl

font-semibold

transition

"

>

View Details

</Link>







<Link

to={`/apply/${startup._id}`}


className="

flex-1

text-center

border

border-blue-600

text-blue-600

hover:bg-blue-50

py-3

rounded-xl

font-semibold

transition

"

>

Join Team

</Link>







</div>







</div>



);


};



export default StartupCard;