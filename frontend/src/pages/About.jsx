import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
    return (
        <div>

            <div className="text-2xl text-center pt-8 border-t">
                <Title text1={'ABOUT'} text2={'US'} />
            </div>

            <div className="my-10 flex flex-col md:flex-row gap-16">
                <img className="w-full md:max-w-[450px]" src={assets.about_img} />
                <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam tenetur exercitationem qui quae praesentium blanditiis? Dolorum itaque perspiciatis voluptatum, laudantium molestias illo ad autem fugit aliquam nostrum ullam officiis deleniti!</p>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Soluta, voluptas animi. Ab ipsam in quibusdam consectetur impedit vel quasi nemo laboriosam cumque. Reiciendis tempore doloribus, ratione similique minima ducimus veritatis?</p>
                    <b className="text-gray-800">Our Mission</b>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae repellendus aut, voluptate labore dignissimos cum perspiciatis dicta consectetur possimus assumenda nesciunt quo accusamus commodi. Hic officiis dicta eveniet! Incidunt, neque?</p>
                </div>
            </div>

            <div className="text-4xl py-4">
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>

            <div className="flex flex-col md:flex-row text-sm mb-20">
                <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Quantity Assurance:</b>
                    <p className="text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eligendi ullam provident aut culpa perspiciatis vitae alias eum nobis assumenda ea dolorum voluptate hic veritatis, reprehenderit, vero dolor natus, placeat saepe?</p>
                </div>
                <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Convinience:</b>
                    <p className="text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eligendi ullam provident aut culpa perspiciatis vitae alias eum nobis assumenda ea dolorum voluptate hic veritatis, reprehenderit, vero dolor natus, placeat saepe?</p>
                </div>
                <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Exceptional Customer Service:</b>
                    <p className="text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eligendi ullam provident aut culpa perspiciatis vitae alias eum nobis assumenda ea dolorum voluptate hic veritatis, reprehenderit, vero dolor natus, placeat saepe?</p>
                </div>
            </div>

            <NewsletterBox />

        </div>
    )
}

export default About