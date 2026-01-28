import { Injectable } from "@angular/core";
import { createClient } from "@supabase/supabase-js";
import { environment } from "../../environments/environment";

@Injectable({providedIn: 'root'})
export class AuthService{
    private supabase = createClient(environment.supabaseUrl, environment.supabasePublishableKey);

    async signUp(
        displayName : string,
        userEmail : string,
        userPassword : string){
        const { data, error } = await this.supabase.auth
            .signUp({
            email: userEmail,
            password: userPassword,
            options: {
                data: {
                    displayName: displayName
                }
            }
        });

        return { data, error };
    }

    async login(
        userEmail : string,
        userPassword : string){
        const { data, error } = await this.supabase.auth
            .signInWithPassword({
            email: userEmail,
            password: userPassword
        });

        return { data, error };
    }
}