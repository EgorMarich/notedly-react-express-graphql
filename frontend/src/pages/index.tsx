import { BrowserRouter as Router, Routes, Route } from "react-router"
import { Layout } from '../components/layout/Layout'
import { Home } from './Home'
import { MyNotes } from './Mynotes';
import { Favorites } from './Favorites'
import { NotePage } from "./Notes";
import { SignUp } from "./SignUp";

const Pages = () => {
    return (
        <Router>
            <Routes>
                <Route element={<Layout />}>
                    <Route index path='/' element={<Home />} />
                    <Route path='/signup' element={<SignUp />} />
                    <Route path='/mynotes' element={<MyNotes />} />
                    <Route path='/favorites' element={<Favorites />} />
                    <Route path="/note/:id" element={<NotePage />} />
                </Route>
            </Routes>
        </Router>
    )
}

export default Pages