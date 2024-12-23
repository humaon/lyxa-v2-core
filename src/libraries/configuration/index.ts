import {FirebaseOptions} from "firebase/app";
import {ServiceAccount} from "firebase-admin";
import {Service} from "typedi";
import {EnvironmentConfigurationType} from "./types/EnvironmentConfigurationType";

export interface ConfigurationOptions {
    tenet?: string;
    redisURL?: string;
    instanceType?: string;
    firebaseClient?: {
        firebaseClientOptions: FirebaseOptions,
        firebaseClientAppName?: string,
    },
    firebaseAdmin?: {
        firebaseAdminServiceAccount: ServiceAccount,
        firebaseAdminAppName?: string,
    },
    environment: EnvironmentConfigurationType
}


@Service()
export class ConfigurationService {

    private readonly _defaultOptions: ConfigurationOptions = {
        redisURL: "redis://localhost:6379",
        tenet: "default",
        instanceType: "unknown",
        firebaseClient: {
            firebaseClientOptions: {
                apiKey: "",
                authDomain: "",
                databaseURL: "",
                projectId: "",
                storageBucket: "",
                messagingSenderId: "",
                appId: "",
                measurementId: ""
            }
        },
        firebaseAdmin: {
            firebaseAdminServiceAccount: {
                projectId: "",
                privateKey: "",
                clientEmail: ""
            }
        },
        environment: EnvironmentConfigurationType.DEV
    };

    private readonly _options: ConfigurationOptions;

    constructor(options?: ConfigurationOptions) {
        this._options = {
            ...this._defaultOptions,
            ...options,
        };
    }

    get options(): ConfigurationOptions {
        return this._options;
    }
}
