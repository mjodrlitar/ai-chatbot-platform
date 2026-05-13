import { chatIcon } from "@/assets/images/images";
import { IBot, IPersona } from "@/interfaces/entries";
import { RootState } from "@/store/store";
import Image from "next/image";
import { useSelector } from "react-redux";

const Card = <E extends IBot | IPersona, F extends (...arg: A[]) => void, A>({
    entity,
    fun,
    arg,
}: {
    entity: E;
    fun: F;
    arg: A;
}) => {
    const { selectedTheme } = useSelector((state: RootState) => state);
    
    if ("session_count" in entity) return (
        <button
            key={entity.id.toString()}
            className={`group relative text-left flex flex-col w-60 h-120 ${selectedTheme.options.middleground} rounded-2xl overflow-hidden shadow-2xl hover:scale-105 hover:shadow-purple-500/50 transition-all duration-500 border border-white/10 backdrop-blur-sm`}
            onClick={() => fun(arg)}
        >
            <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 via-transparent to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"></div>
            <p className="font-bold my-3 text-xl truncate text-white text-center group-hover:text-purple-300 transition-colors duration-300">
                {entity.name}
            </p>

            <div className="relative h-[40%] bg-linear-to-br from-gray-900 via-purple-900/30 to-black flex items-center justify-center overflow-hidden">
                <Image
                    src={entity.avatar as string}
                    alt="entity-avatar"
                    width={140}
                    height={140}
                    className="relative z-10 w-full h-full"
                />
            </div>

            <div className="relative flex flex-col gap-2 p-5 h-[60%] bg-linear-to-b from-transparent to-black/40">
                {entity.user?.username && (
                    <div className="flex flex-col h-[20%] gap-2">
                        <p className="text-xs font-medium text-purple-300/80 uppercase tracking-wider">
                            {entity.user.username}
                        </p>
                    </div>
                )}
                {entity.public_description && (
                    <p className="text-sm text-gray-300/90 line-clamp-2 leading-relaxed mt-1 h-[50%] overflow-hidden">
                        {entity.public_description}
                    </p>
                )}
                {entity.tags && (
                    <div className="flex flex-wrap gap-2 h-[30%]">
                        {entity.tags.map((tag) => (
                            <p
                                key={tag}
                                className="text-xs h-fit font-medium p-[5px] border rounded-[5px] border-white/90 text-gray-400/80 tracking-wider"
                            >
                                #{tag}
                            </p>
                        ))}
                    </div>
                )}

                {entity.session_count && (
                    <div className="absolute bottom-3 right-3 text-xs font-semibold text-white flex gap-2">
                        <Image
                            src={chatIcon}
                            alt="chat-icon"
                            width={20}
                            height={20}
                        />
                        <p>{entity.session_count}</p>
                    </div>
                )}
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-linear-to-tl from-purple-500/30 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
        </button>
    );
    else return <button
            key={entity.id.toString()}
            className={`group relative text-left flex flex-col w-60 h-120 ${selectedTheme.options.middleground} rounded-2xl overflow-hidden shadow-2xl hover:scale-105 hover:shadow-purple-500/50 transition-all duration-500 border border-white/10 backdrop-blur-sm`}
            onClick={() => fun(arg)}
        >
            <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 via-transparent to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"></div>
            <p className="font-bold my-3 text-xl truncate text-white text-center group-hover:text-purple-300 transition-colors duration-300">
                {entity.name}
            </p>

            <div className="relative h-[40%] bg-linear-to-br from-gray-900 via-purple-900/30 to-black flex items-center justify-center overflow-hidden">
                <Image
                    src={entity.avatar as string}
                    alt="entity-avatar"
                    width={140}
                    height={140}
                    className="relative z-10 w-full h-full"
                />
            </div>

            <div className="relative flex flex-col gap-2 p-5 h-[60%] bg-linear-to-b from-transparent to-black/40">
                {entity.name && (
                    <div className="flex flex-col h-[20%] gap-2">
                        <p className="text-xs font-medium text-purple-300/80 uppercase tracking-wider">
                            {entity.name}
                        </p>
                    </div>
                )}
                {entity.description && (
                    <p className="text-sm text-gray-300/90 line-clamp-2 leading-relaxed mt-1 h-[50%] overflow-hidden">
                        {entity.description}
                    </p>
                )}
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-linear-to-tl from-purple-500/30 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
        </button>
};

export default Card;
