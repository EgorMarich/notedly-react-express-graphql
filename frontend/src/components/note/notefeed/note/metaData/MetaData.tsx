import s from './MetaData.module.scss'

export const MetaData = ({children}: any) => {
    return (
        <div className={s.data}>{children}</div>
    )
}