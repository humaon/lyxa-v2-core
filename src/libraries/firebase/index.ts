import * as admin from 'firebase-admin';
import { Service } from 'typedi';
import { ServiceAccount } from 'firebase-admin';
import {ConfigurationService} from "../configuration";
import {Error} from "mongoose";

const DEFAULT_STORAGE_BUCKET = process.env.FIREBASE_STORAGE_BUCKET || 'lyxa-default';

@Service()
export class FirebaseService {
    private readonly _superApp: admin.app.App;
    private readonly _userApp: admin.app.App;
    private readonly _shopApp: admin.app.App;
    private readonly _riderApp: admin.app.App;

    constructor(private configService: ConfigurationService) {
        const config = this.configService.options;

        if (!config.firebaseAdmin) {
            throw new Error('Firebase Admin configuration is missing.');
        }

        const { super: superConfig, user, shop, rider } = config.firebaseAdmin;

        this._superApp = admin.initializeApp({
            credential: admin.credential.cert(superConfig.firebaseAdminServiceAccount as ServiceAccount),
            storageBucket: DEFAULT_STORAGE_BUCKET,
        }, superConfig.firebaseAdminAppName || 'super-app');

        this._userApp = admin.initializeApp({
            credential: admin.credential.cert(user.firebaseAdminServiceAccount as ServiceAccount),
            storageBucket: DEFAULT_STORAGE_BUCKET,
        }, user.firebaseAdminAppName || 'user-app');

        this._shopApp = admin.initializeApp({
            credential: admin.credential.cert(shop.firebaseAdminServiceAccount as ServiceAccount),
            storageBucket: DEFAULT_STORAGE_BUCKET,
        }, shop.firebaseAdminAppName || 'shop-app');

        this._riderApp = admin.initializeApp({
            credential: admin.credential.cert(rider.firebaseAdminServiceAccount as ServiceAccount),
            storageBucket: DEFAULT_STORAGE_BUCKET,
        }, rider.firebaseAdminAppName || 'rider-app');
    }

    get superApp(): admin.app.App {
        return this._superApp;
    }

    get userApp(): admin.app.App {
        return this._userApp;
    }

    get shopApp(): admin.app.App {
        return this._shopApp;
    }

    get riderApp(): admin.app.App {
        return this._riderApp;
    }
}
