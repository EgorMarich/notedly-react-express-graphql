import s from './MetaInfo.module.scss'

export const MetaInfo = ({children}: any) => {
    return (
        <div className={s.info}>{children}</div>
    )
}