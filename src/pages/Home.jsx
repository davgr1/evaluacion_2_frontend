import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import Nav from '../components/Nav';

const Home = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')

    const use = localStorage.getItem('fakestore_use') || sessionStorage.getItem('fakestore_use')
    
    useEffect(() => {
        if(!token){
            navigate("/")
            return
        }
    },[navigate, token])

    const handleLogout = () => {
        localStorage.removeItem('fakestore_token')
        localStorage.removeItem('fakestore_user')
        localStorage.removeItem('fakestore_email')
        sessionStorage.removeItem('fakestore_token')
        sessionStorage.removeItem('fakestore_user')
        sessionStorage.removeItem('fakestore_email')
        navigate('/') 
    }

    return(
        <div className='flex flex-col min-h-screem bg-gray-100'>
            {token && <Nav/>}
            <div className='flex flex-col items-center justify-center flex-grow'>
                <header className='text-center'>
                    <h1 className='text-4xl font-bold text-blue-600'>
                        Bievenido {use ? `, ${use}` : ''}
                    </h1>
                    <p className='mt-4 text-gray-700'>Explora las funcionalidades </p>
                </header>
                <main className='mt-8'>
                    <button onClick={handleLogout} className='px6 py3 text-white bg-orage-500 rounded-lg hover:bg-blue-600'>
                        Cerrar Sesión
                    </button>
                </main>
            </div>
        </div>
    )
}

export default Home;