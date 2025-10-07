import React from "react";
import DynamicIcon from "@/components/Utilities/DynamicIcon/DynamicIcon";
import ButtonLoader from "@/components/Utilities/ButtonLoader/ButtonLoader";

const Button = ({ className,  onClick, buttonSettings, defaultContent, buttonIcon=null, disabled, type, loader }) => {

    return (
        <button
            type={type}
            onClick={onClick}
            className={className}
            disabled={disabled}
            style={{
                backgroundColor: buttonSettings?.bg_color ?? "white",
                color: buttonSettings?.text_color ?? "black",
                width: (buttonSettings?.button_width ?? 100) + "%",
                paddingTop: (buttonSettings?.padding?.top ?? 5) + "px",
                paddingBottom: (buttonSettings?.padding?.bottom ?? 5) + "px",
            }}
        >
            {loader ?
                (<>
                   <ButtonLoader />
                    <div>{buttonSettings?.button_text ?? defaultContent}</div>
                </>)
                :(
                    <div className="flex items-center justify-center gap-2">
                        {buttonIcon && <DynamicIcon iconName={buttonIcon?.icon ?? ""} className={buttonIcon?.className ?? ""} />}
                        <div>{buttonSettings?.button_text ?? defaultContent}</div>
                    </div>
                )
            }
        </button>
    );
};

export default Button;

