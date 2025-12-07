import s from './Main.module.scss'

export const Main = ({children}: any) => {
    return (
        <main className={s.main}>{children}</main>
    )
}