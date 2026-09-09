import React from 'react';
import { createContext, useReducer } from "react";

const Context = createContext({});

const initialState = {
    uid: '',
    id: '',
    extra: {},
    moveAgePageInfo: {
        first: {
            type: '',
            text: '',
        },
        second: {
            type: '',
            text: '',
        },
    },
    pushData: {},
    pageData: {
        limit: 10,
        page: 0,
        pageReset: 0,
        searchData: {},
    },
    haveChat: false,
    // 기본 값들
}

function reducer(state, action) {
    switch(action.type) {
        case 'SET_UID':
            return {
                ...state,
                uid: action.uid,
                id: action.id,
                extra: action.extra
            }
        case 'SET_EXTRA':
            return {
                ...state,
                extra: action.extra
            }
        case 'SET_MOVEAGEPAGEINFO':
            return {
                ...state,
                moveAgePageInfo: action.moveAgePageInfo
            }
        case 'SET_PUSHDATA':
            return {
                ...state,
                pushData: action.pushData
            }
        case 'SET_PAGEDATARESET':
            return {
                ...state,
                pageData: {
                    limit: action.limit || 10,
                    page: action.page || 0,
                    pageReset: action.pageReset || 0,
                    searchData: action.searchData,
                }
            }
        case 'SET_PAGERESET':
            return {
                ...state,
                pageData: {
                    ...state.pageData,
                    pageReset: action.pageReset,
                }
            }
        case 'SET_PAGE':
            return {
                ...state,
                pageData: {
                    ...state.pageData,
                    page: action.page,
                }
            }
        case 'SET_PAGESEARCH':
            return {
                ...state,
                pageData: {
                    ...state.pageData,
                    searchData: action.searchData,
                }
            }
        case 'SET_PAGELIMIT':
            return {
                ...state,
                pageData: {
                    ...state.pageData,
                    limit: action.limit,
                }
            }
        case 'SET_HAVECHAT':
            return {
                ...state,
                haveChat: action.haveChat
            }
        default:
            return state;
    }
}

const Provider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const value = { state, dispatch };
    return <Context.Provider value={value}>{children}</Context.Provider> ;
};

export { Context, Provider };
