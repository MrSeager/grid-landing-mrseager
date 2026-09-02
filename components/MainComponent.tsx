//Components
import MainComponentItem from "./MainComponentItem";

export default function MainComponent() {
    return(
        <main className="z-0 border border-[#4785ff] max-w-[120rem] w-full grid md:grid-cols-2 lg:grid-cols-4">
            <div 
                className="aspect-1/1 cursor-pointer border border-[#4785ff] md:col-span-2 md:row-span-2 flex flex-col gap-10 items-start justify-center p-5 md:p-10 duration-300
                            hover:bg-[#335cff] hover:p-15 hover:gap-15">
                <h2 className="text-[55px] text-base/12">A classroom <br className="hidden lg:block" /> for every child.</h2>
                <p className="text-[#e5ecff] text-sm">We fund the schools, train the teachers, and<br className="hidden lg:block" /> measure what works — so every child we reach<br className="hidden lg:block" /> today becomes a graduate tomorrow.</p>
            </div>
            <MainComponentItem 
                img={'/images/icon-sparkle.svg'}
                head='2.4M'
                par1='Students reached'
                par2='Across 31 countries since 2011.'
            />
            <MainComponentItem 
                img={'/images/icon-plus.svg'}
                head='1,284'
                par1='Schools partnered'
                par2='In 14 countries, from Kenya to Guatemala.'
            />
            <MainComponentItem 
                img={'/images/icon-arrow-right.svg'}
                head='38K'
                par1='Teachers trained'
                par2='Equipped with modern tools and methodology.'
            />
            <MainComponentItem 
                img={'/images/icon-trending-up.svg'}
                head='3.1×'
                par1='Graduation lift'
                par2='Partner schools outperform national averages 3x.'
            />
        </main>
    );
}