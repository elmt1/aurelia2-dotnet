import { inject } from "@aurelia/kernel";
import type { Params } from "@aurelia/router";
import { IRouter } from "@aurelia/router";
import { AccountService } from "./account-service.js";

@inject(AccountService, IRouter)
export class ConfirmEmailPage {
    private userId: string | null = null;
    private code: string | null = null;
    private confirmed: boolean = false;
    private error: boolean = false;

    constructor(private readonly accountService: AccountService, private readonly router: IRouter) { }

    public canLoad(params: Params): boolean {
        this.userId = params.userId ?? null;
        this.code = params.code ?? null;

        if (this.userId && this.code)
            return true;
        else
            return false;
    }

    public async attaching() {
        if (!this.userId || !this.code) {
            this.error = true;
            return;
        }

        try {
            const response = await this.accountService.confirmEmail(this.userId, this.code);
            if (response === true) {
                this.confirmed = true;
                console.log('Email confirmation successful.');
            } else {
                this.error = true;
                console.log('Email confirmation unsuccessful.');
            }
        } catch (error) {
            this.error = true;
            console.error('Email confirmation failed:', error);
        }
    }

    public logIn() {
        void this.router.load('/login');
    }
}