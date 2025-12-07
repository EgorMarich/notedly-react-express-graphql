import { Link } from 'react-router'
import { Nav } from './nav/Nav'
import { NavList } from './navList/NavList'

export const Navigation = () => {
    return (
        <Nav>
            <NavList>
                <li>
                    <Link to='/'>Home</Link>
                </li>
                <li>
                    <Link to='/mynotes'>My Notes</Link>
                </li>
                <li>
                    <Link to='/favorites'>Favorites</Link>
                </li>
            </NavList>
        </Nav>
    )
}