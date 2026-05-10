import React, { createContext, useContext, useState, useEffect, useRef } from 'react'
import { trpcBasicClient } from './utils/trpc'
import { setAccessToken } from './utils/accessToken'
import { Spinner } from './ui/spinner';

interface User {
    id: string
    username: string;
    email: string
}

interface AuthState {
    isAuth: boolean
    user: User | null
    login: (email: string, password: string) => Promise<void>
    register: (email: string, password: string) => Promise<void>
    resetPassword: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    refreshAccessToken: () => Promise<string | null>
}

const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isAuth, setIsAuth] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const initialized = useRef(false)

    const refreshAccessToken = async () => {
        try {
            const response = await trpcBasicClient.auth.refresh.mutate();
            setAccessToken(response.accessToken);
            return response.accessToken;
        } catch (error) {
            setAccessToken(null);
            return null;
        }
    };

    // Restore auth state on app load
    useEffect(() => {
        if (initialized.current) return;
        initialized.current = true;

        const initAuth = async () => {
            // 메모리 저장 방식이므로 새로고침 시 항상 리프레시 토큰으로 세션 복구 시도
            const token = await refreshAccessToken();

            if (token) {
                try {
                    const userData = await trpcBasicClient.auth.me.query();
                    setUser(userData as any);
                    setIsAuth(true);
                } catch {
                    setIsAuth(false);
                }
            } else {
                setIsAuth(false);
            }
            setIsLoading(false);
        };

        initAuth();
    }, []);

    const login = async (email: string, password: string) => {
        const response = await trpcBasicClient.auth.login.mutate({
            email,
            password
        });

        setAccessToken(response.accessToken);
        setUser(response.user as any);
        setIsAuth(true);
    }

    const register = async (email: string, password: string) => {
        const response = await trpcBasicClient.auth.register.mutate({
            email,
            password
        });

        setAccessToken(response.accessToken);
        setUser(response.user as any);
        setIsAuth(true);
    }

    const resetPassword = async (email: string, password: string) => {
        const response = await trpcBasicClient.auth.resetPassword.mutate({
            email,
            password
        });

        setAccessToken(response.accessToken);
        setUser(response.user as any);
        setIsAuth(true);
    }

    const logout = async () => {
        await trpcBasicClient.auth.logout.mutate();

        setAccessToken(null)
        setUser(null)
        setIsAuth(false)
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen gap-2 flex-col">
                <Spinner data-icon="inline-start" className="size-12" />
                페이지 로딩중
            </div>
        )
    }

    return (
        <AuthContext.Provider value={{ isAuth, user, login, register, resetPassword, logout, refreshAccessToken }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth 는 반드시 AuthProvider 내부에서 사용되어야 합니다')
    }
    return context
}