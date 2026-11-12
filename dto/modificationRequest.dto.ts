export type ModificationRequestSimple = {
    _id: string;
    name: string;
    /** Optional: the field ACL may leave it out. */
    title?: string;
};
