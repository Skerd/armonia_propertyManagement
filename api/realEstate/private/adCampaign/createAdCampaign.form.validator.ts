import {buildCreateZodSchema} from "../../../../../core/helpers/schemaDefBuilder";
import type {ValidationContext} from "../../../../../core/helpers/zodBuilder";
import {AdCampaignSchemaDef} from "./adCampaign.schema-def";
import {withContentFieldsCheck} from "./adCampaignContent.refine";
import {withPlaceholderCheck} from "./adCampaignPlaceholders.refine";

/** Fields an author may write `{tokens}` into. */
const TOKEN_FIELDS = ["subjectOverride", "bodyHtmlOverride"] as const;

export function createAdCampaignFormSchema(languageCode: string, form: any = null, _permissions?: unknown, _readPermissions?: unknown, context: ValidationContext = {}) {
    return withContentFieldsCheck(
        withPlaceholderCheck(
            buildCreateZodSchema(AdCampaignSchemaDef, languageCode, form, context),
            TOKEN_FIELDS,
            languageCode,
            form,
        ),
        languageCode,
        form,
    );
}
