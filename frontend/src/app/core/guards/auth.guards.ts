import { CanActivateFn } from "@angular/router";

export const privateGuard = (): CanActivateFn => {
    console.log('PrivateGuard');
    return () => {
        return true;
    };
};

export const publicGuard = (): CanActivateFn => {
    console.log('PrivateGuard');
    return () => {
        return true;
        };
    };