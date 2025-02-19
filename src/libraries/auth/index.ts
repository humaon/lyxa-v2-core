import jwt, {SignOptions} from "jsonwebtoken";
import {getLibraries} from "../../index";
import {EntityContext} from "../trpc/context";

export enum AuthEntityType {
    USER = "USER",
    SELLER = "SELLER",
    DELIVERY_BOY = "DELIVERY_BOY",
    CRM = "CRM"
}

/**
 * Sign a JWT for the given entity (id + type).
 * It will fetch the secret for that entity type and create a token.
 */
export async function signToken(
    entity: { id: string; type: AuthEntityType, parameters: Record<string, unknown> },
    options?: SignOptions
): Promise<string> {
    if (!entity?.type) {
        throw new Error('Entity type is required to sign token');
    }

    const secret = await getLibraries()
        .getSecretsService()
        .getKey(`${entity.type.toUpperCase()}_JWT_TOKEN`);

    if (!secret) {
        throw new Error(`No secret found for entity type: ${entity.type}`);
    }

    const payload = {
        id: entity.id,
        type: entity.type,
        parameters: entity.parameters,
    };

    return jwt.sign(payload, secret, options);
}

export async function verifyToken(entityTypes: AuthEntityType[], token: string): Promise<EntityContext | undefined> {
    for(const entityType of entityTypes) {
        const secret = await getLibraries().getSecretsService().getKey(entityType.toUpperCase() + "_JWT_TOKEN");

        try {
            return jwt.verify(token, secret!) as EntityContext;
        } catch(err) {
        }
    }
}
