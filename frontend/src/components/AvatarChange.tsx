import { uploadIcon } from "@/assets/images/images";
import Image from "next/image";
import { ChangeEvent, Dispatch, SetStateAction, useEffect, useState } from "react";

interface IAvatarChangeProps {
    file: File;
    onFileSelect: Dispatch<SetStateAction<File>>;
}

const AvatarChange = ({ file, onFileSelect }: IAvatarChangeProps) => {
    const [fileUrl, setFileUrl] = useState<string>(null);

    const handleAvatarChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
		e.preventDefault()

		const uploadFile = e.target.files?.[0]
		
		if (!uploadFile) return

        onFileSelect(uploadFile)
    };

    useEffect(() => {
		if (file) {
            const objectUrl = URL.createObjectURL(file);

            setFileUrl(objectUrl);
        }

        return () => {
            if (file) {
                URL.revokeObjectURL(fileUrl);
            }
        };
    }, [file]);

    return (
        <form className="group relative cursor-pointer w-full h-full border-3 border-white/30 bg-white/10 rounded-2xl ">
            <label
                htmlFor="avatar"
                className="absolute z-10 inset-0 flex items-center justify-center bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <Image
                    src={uploadIcon}
                    alt="upload-icon"
                    width={50}
                    height={50}
                    draggable={false}
                />
            </label>
            {fileUrl && (
                <Image
                    src={fileUrl}
                    alt="avatar"
                    width={120}
                    height={120}
                    className="rounded-2xl border-3 w-full h-full border-white/30 bg-white/10 transition-all duration-500"
                />
            )}

            <input
                type="file"
                className="absolute top-0 left-0 opacity-0 cursor-pointer z-20 w-full h-full transition-all duration-500"
                onChange={handleAvatarChange}
            />
        </form>
    );
};

export default AvatarChange;
