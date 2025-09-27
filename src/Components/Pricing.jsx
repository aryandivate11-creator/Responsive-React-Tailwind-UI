import React from "react";
import { CheckCircle2 } from "lucide-react";
import { features, pricingOptions } from "../Constants";

const Pricing = ()=>{
    return(
       <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wider">
            Pricing
        </h2>
        <div className="flex flex-wrap">
            {pricingOptions.map((options,index) =>(
                <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
                    <div className="p-10 border border-neutral-800 rounded-xl">
                        <p className="text-4xl mb-8">
                            {options.title}
                            {options.title === "Pro" && (
                                <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text text-4xl ml-2 mb-4">
                                    (Most popular)
                                </span>
                            )}
                        </p>
                        <p className="mb-8">
                            <span className="text-5xl mt-6 mr-2">{options.price}</span>
                            <span className="text-neutral-500 tracking-tight">/Month</span>
                        </p>
                        <ul>
                            {options.features.map((feature,index) =>(
                                <li key={index} className="flex mt-8 items-center">
                                   <CheckCircle2 />
                                    <span className="ml-2">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <a href="#" className="inline-flex justify-center items-center text-center w-full h-12 p-5 mt-20 text-xl tracking-tight hover:bg-orange-900 border border-orange-900 rounded-lg">Subscribe</a>
                    </div>
                </div>
            ))}
        </div>
       </div>
    )
}

export default Pricing