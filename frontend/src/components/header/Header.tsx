import { HeaderBar } from "./headerBar/HeaderBar"
import { LogoText } from "./LogoText/LogoText"

export const Header = () => {
    return (
        <HeaderBar>
            <img src="" alt="Notedly Logo" height={40}/>
            <LogoText>Notedly</LogoText>
        </HeaderBar>
    )
}