import { Header } from "../header/Header";
import s from './Layout.module.scss'
import { Navigation } from "../navigation/Navigation";
import { Wrapper } from "../wrapper/Wrapper";
import { Main } from '../main/Main'

export const Layout = ({ children }: any) => {
    return (
        <>
            <Header />
            <Wrapper>
                <Navigation />
                <Main className={s.main}>{children}</Main>
            </Wrapper>
        </>
    )
}
