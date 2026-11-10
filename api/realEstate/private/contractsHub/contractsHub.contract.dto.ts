import type {
    ContractPaymentStatus,
    ContractRegistryStatus,
    ContractRegistryType,
    ContractsHubSourceType,
} from "./contractsHub.constants";
import type {SimpleBlankUser} from "../../../../../core/dto/user.dto";
import type {ProjectSimple} from "../../../../dto/project.dto";
import type {UnitSimple} from "../../../../dto/unit.dto";

export type ContractRegistryRow = {
    _id: string;
    sourceType: ContractsHubSourceType;
    sourceId: string;
    contractNumber?: string;
    client?: SimpleBlankUser;
    project?: ProjectSimple;
    unit?: UnitSimple;
    /** Absent on a sale row when the caller may not read the sale's payment type (SEC-09). */
    contractType?: ContractRegistryType;
    /** Absent when the caller may not read the reservation's status (SEC-09); a sale row is always "sold". */
    status?: ContractRegistryStatus;
    signatureDate?: string;
    uploadDate?: string;
    agent?: SimpleBlankUser;
    /** Absent when the caller may not read the money it is worked out from (SEC-09). */
    paymentStatus?: ContractPaymentStatus;
};
