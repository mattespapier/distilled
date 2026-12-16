/** Compile-only: Query.fn unwraps Query/Effect fields on the returned plan. */

import type * as Effect from "effect/Effect";
import type * as Function from "effect/Function";
import type * as Redacted from "effect/Redacted";
import type * as Stream from "effect/Stream";
import {
  filterQuery,
  flatMapQuery,
  itemsQuery,
  mapQuery,
  ofQuery,
  pagesQuery,
  queryFn,
} from "./graphql.ts";
import type {
  GqlError,
  GqlTransport,
  GraphQLFailure,
  GraphQLPaginationError,
  GraphQLTransportError,
  MapInput,
  OpaqueMapped,
  OpaqueScalar,
  UnknownGraphQLError,
  UnwrapOpaqueScalar,
} from "./graphql.ts";
import type { FieldWithArgs } from "./graphql.ts";
import type { PlanError, Query, QueryError, UnwrapPlan } from "./query.ts";

type Plan = {
  readonly email: Query<string>;
  readonly projects: Query<ReadonlyArray<{ name: string; stars: number }>>;
  readonly flag: Effect.Effect<boolean>;
};

type Unwrapped = UnwrapPlan<Plan>;
type Assert<T extends true> = T;
type Equal<Left, Right> = [Left] extends [Right] ? ([Right] extends [Left] ? true : false) : false;
type StrictEqual<L, R> =
  (<T>() => T extends L ? 1 : 2) extends <T>() => T extends R ? 1 : 2 ? true : false;

type _Email = Assert<Equal<Unwrapped["email"], string>>;
type _Projects = Assert<
  Equal<Unwrapped["projects"], ReadonlyArray<{ name: string; stars: number }>>
>;
type _Flag = Assert<Equal<Unwrapped["flag"], boolean>>;

// U+2500U+2500 Errors U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500
declare class NotFound {
  readonly _tag: "NotFound";
  readonly message: string;
}
declare class RateLimited {
  readonly _tag: "RateLimited";
  readonly message: string;
}
declare const project: Query<
  { name: string; services: ReadonlyArray<{ name: string }> },
  NotFound | RateLimited
>;
declare const me: Query<{ email: string }, RateLimited>;
declare const lookup: Effect.Effect<number, "lookup-failed">;

type ErrorPlan = {
  readonly name: typeof project.name;
  readonly services: Query<ReadonlyArray<string>, NotFound>;
  readonly email: typeof me.email;
  readonly lookup: typeof lookup;
};

type _FieldsKeepRootErrors = Assert<
  Equal<(typeof project.name)["errorType"], NotFound | RateLimited>
>;
type _PlanError = Assert<Equal<PlanError<ErrorPlan>, NotFound | RateLimited | "lookup-failed">>;
type _NoErrors = Assert<Equal<PlanError<{ literal: 1 }>, never>>;
type _QueryError = Assert<
  Equal<
    Exclude<
      QueryError<NotFound>,
      | GraphQLFailure<NotFound | UnknownGraphQLError>
      | UnknownGraphQLError
      | GraphQLTransportError
      | GqlError
    >,
    NotFound
  >
>;

// U+2500U+2500 Pagination U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500
declare const services: Query<ReadonlyArray<{ name: string }>, NotFound>;
type PagedItems = ReturnType<typeof itemsQuery<{ name: string }, NotFound>>;
type _ItemsValue = Assert<Equal<Stream.Success<PagedItems>, { name: string }>>;
type _ItemsError = Assert<
  Equal<
    Extract<Stream.Error<PagedItems>, { _tag: "NotFound" | "GraphQLPaginationError" }>["_tag"],
    "NotFound" | "GraphQLPaginationError"
  >
>;
export type _Services = typeof services;

// U+2500U+2500 Nullability U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500
declare const nullable: Query<{
  owner: { name: string; tags: ReadonlyArray<string> | null } | null;
}>;
type _NullParent = Assert<Equal<UnwrapPlan<typeof nullable.owner.name>, string | null>>;

// U+2500U+2500 Query.map on objects U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500U+2500
declare const service: Query<{
  name: string;
  stars: number;
  latestDeployment: { id: string; status: string } | null;
  tags: ReadonlyArray<{ label: string }>;
}>;
const deployment = /*@__PURE__*/ service.latestDeployment.pipe(
  /*@__PURE__*/ mapQuery((d) => ({ id: d.id, status: d.status })),
);
type _ObjectMap = Assert<
  Equal<UnwrapPlan<typeof deployment>, { id: string; status: string } | null>
>;
const popular = /*@__PURE__*/ service.stars.pipe(/*@__PURE__*/ mapQuery((stars) => stars > 5));
type _ScalarMap = Assert<Equal<UnwrapPlan<typeof popular>, boolean>>;
const labels = /*@__PURE__*/ service.tags.pipe(/*@__PURE__*/ mapQuery((tag) => tag.label));
type _ListMap = Assert<Equal<UnwrapPlan<typeof labels>, ReadonlyArray<string>>>;

// Fields with arguments: a required argument makes the field a call only;
// all-optional arguments also allow the bare read.
declare const accountQuery: Query<{
  byId: FieldWithArgs<{ name: string }, { readonly accountId: string }>;
  avatarUrl: FieldWithArgs<string, { readonly size?: number | undefined }, false>;
}>;
type _ById = Assert<Equal<UnwrapPlan<ReturnType<typeof accountQuery.byId>["name"]>, string>>;
type _AvatarCall = Assert<Equal<UnwrapPlan<ReturnType<typeof accountQuery.avatarUrl>>, string>>;
type _AvatarBare = Assert<Equal<UnwrapPlan<typeof accountQuery.avatarUrl>, string>>;
// @ts-expect-error a required argument cannot be left out
accountQuery.byId({});
// @ts-expect-error a field with a required argument has no bare read
type _NoBareRead = (typeof accountQuery.byId)["pipe"];

// Opaque object-typed scalars: no sub-field selection on Query, plain T inside
// Query.map / Query.flatMap, and UnwrapPlan strips OpaqueScalar<T> back to T.
interface FakeSettings {
  readonly entries?: Readonly<Record<string, { readonly label?: string }>> | undefined;
}
declare const resourceQuery: Query<{
  readonly settings: FieldWithArgs<
    OpaqueScalar<FakeSettings>,
    { readonly includeDetails?: boolean | undefined },
    false
  >;
  readonly annotations: OpaqueScalar<Readonly<Record<string, string>>> | null;
  readonly credentials: Redacted.Redacted<Readonly<Record<string, string>>>;
  readonly snapshots: ReadonlyArray<OpaqueScalar<FakeSettings>>;
  readonly matrix: ReadonlyArray<ReadonlyArray<OpaqueScalar<FakeSettings>>>;
  readonly secret: Redacted.Redacted<string>;
}>;
// @ts-expect-error an OpaqueScalar field does not expose object sub-fields as GraphQL selections
type _NoOpaqueSubfield = (typeof resourceQuery.settings)["entries"];
// @ts-expect-error an OpaqueScalar string map does not allow key selection on Query
type _NoOpaqueIndex = (typeof resourceQuery.annotations)["alpha"];
// @ts-expect-error a sensitive Redacted map does not allow key selection on Query
type _NoSensitiveOpaqueIndex = (typeof resourceQuery.credentials)["API_KEY"];
// @ts-expect-error an array of OpaqueScalar does not expose object sub-fields as GraphQL selections
type _NoOpaqueArraySubfield = (typeof resourceQuery.snapshots)["entries"];
const calledOpaqueArray = /*@__PURE__*/ resourceQuery.snapshots({ first: 5 });
type _OpaqueArrayCallable = Assert<
  Equal<typeof calledOpaqueArray, Query<ReadonlyArray<OpaqueScalar<FakeSettings>>>>
>;
type _OpaqueArrayCallUnwrap = Assert<
  Equal<UnwrapPlan<typeof calledOpaqueArray>, ReadonlyArray<FakeSettings>>
>;

type _UnwrapOpaqueBare = Assert<Equal<UnwrapPlan<typeof resourceQuery.settings>, FakeSettings>>;
type _UnwrapOpaqueCall = Assert<
  Equal<UnwrapPlan<ReturnType<typeof resourceQuery.settings>>, FakeSettings>
>;
type _UnwrapOpaqueNullable = Assert<
  Equal<UnwrapPlan<typeof resourceQuery.annotations>, Readonly<Record<string, string>> | null>
>;
type _UnwrapSensitiveOpaque = Assert<
  Equal<
    UnwrapPlan<typeof resourceQuery.credentials>,
    Redacted.Redacted<Readonly<Record<string, string>>>
  >
>;
type _UnwrapOpaqueArray = Assert<
  Equal<UnwrapPlan<typeof resourceQuery.snapshots>, ReadonlyArray<FakeSettings>>
>;
type _UnwrapOpaqueNestedArray = Assert<
  Equal<UnwrapPlan<typeof resourceQuery.matrix>, ReadonlyArray<ReadonlyArray<FakeSettings>>>
>;
const entryNames = /*@__PURE__*/ resourceQuery.settings.pipe(
  /*@__PURE__*/ mapQuery((s) => Object.keys(s.entries ?? {})),
);
type _OpaqueMap = Assert<Equal<UnwrapPlan<typeof entryNames>, Array<string>>>;
const nestedMutable = /*@__PURE__*/ resourceQuery.settings.pipe(
  /*@__PURE__*/ mapQuery((s) => [Object.keys(s.entries ?? {})]),
);
type _OpaqueNestedMutable = Assert<Equal<UnwrapPlan<typeof nestedMutable>, Array<Array<string>>>>;
const snapshotCounts = /*@__PURE__*/ resourceQuery.snapshots.pipe(
  /*@__PURE__*/ mapQuery((snaps) => snaps.map((s) => Object.keys(s.entries ?? {}).length)),
);
type _OpaqueArrayMap = Assert<Equal<UnwrapPlan<typeof snapshotCounts>, Array<number>>>;
const matrixFlattened = /*@__PURE__*/ resourceQuery.matrix.pipe(
  /*@__PURE__*/ mapQuery((rows) =>
    rows.flatMap((row) => row.map((s) => Object.keys(s.entries ?? {}).length)),
  ),
);
type _OpaqueNestedArrayMap = Assert<Equal<UnwrapPlan<typeof matrixFlattened>, Array<number>>>;
const annotationKeys = /*@__PURE__*/ resourceQuery.annotations.pipe(
  /*@__PURE__*/ mapQuery((a) => Object.keys(a ?? {})),
);
type _OpaqueNullableMap = Assert<Equal<UnwrapPlan<typeof annotationKeys>, Array<string>>>;
const flatMappedSettings = /*@__PURE__*/ resourceQuery.settings.pipe(
  /*@__PURE__*/ flatMapQuery((s) => resourceQuery.secret.pipe(mapQuery((sec) => ({ s, sec })))),
);
type _OpaqueFlatMap = Assert<
  Equal<UnwrapPlan<typeof flatMappedSettings>, { s: FakeSettings; sec: Redacted.Redacted<string> }>
>;
const mappedResource = /*@__PURE__*/ resourceQuery.pipe(
  /*@__PURE__*/ mapQuery((res) => ({
    settings: res.settings,
    annotations: res.annotations,
    credentials: res.credentials,
    snapshots: res.snapshots,
    matrix: res.matrix,
  })),
);
type _OpaqueInsideObjectMap = Assert<
  Equal<
    UnwrapPlan<typeof mappedResource>,
    {
      readonly settings: FakeSettings;
      readonly annotations: Readonly<Record<string, string>> | null;
      readonly credentials: Redacted.Redacted<Readonly<Record<string, string>>>;
      readonly snapshots: ReadonlyArray<FakeSettings>;
      readonly matrix: ReadonlyArray<ReadonlyArray<FakeSettings>>;
    }
  >
>;

// Primitive, enum, unknown, Redacted, nullable, and nested scalar lists:
// no sub-field selection on Query, plain array inside Query.map, matching
// runtime isScalarTypeRef (e.g. rootLeaf<ReadonlyArray<string>>(..., true)).
declare const rootStringListQuery: Query<ReadonlyArray<string>>;
declare const nullableStringListQuery: Query<ReadonlyArray<string> | null>;
declare const nestedNullableStringListQuery: Query<ReadonlyArray<ReadonlyArray<
  string | null
> | null> | null>;
declare const enumListQuery: Query<ReadonlyArray<"READ" | "WRITE">>;
declare const unknownListQuery: Query<ReadonlyArray<unknown>>;
declare const anyListQuery: Query<ReadonlyArray<any>>;
declare const redactedListQuery: Query<ReadonlyArray<Redacted.Redacted<string>>>;

// @ts-expect-error a primitive scalar list does not expose item properties on Query
type _NoScalarListItemProp = (typeof rootStringListQuery)["toUpperCase"];
// @ts-expect-error a nullable scalar list does not expose item properties on Query
type _NoNullableScalarListItemProp = (typeof nullableStringListQuery)["toUpperCase"];

declare const scalarListWithError: Query<ReadonlyArray<string>, NotFound>;
const calledScalarList = /*@__PURE__*/ scalarListWithError({ limit: 10 });
type _ScalarListCallable = Assert<
  Equal<typeof calledScalarList, Query<ReadonlyArray<string>, NotFound>>
>;
type _ScalarListCallUnwrap = Assert<
  Equal<UnwrapPlan<typeof calledScalarList>, ReadonlyArray<string>>
>;
const calledNullableScalarList = /*@__PURE__*/ nullableStringListQuery({ limit: 10 });
type _NullableScalarListCallable = Assert<
  Equal<typeof calledNullableScalarList, Query<ReadonlyArray<string> | null>>
>;

const mappedRootStrings = /*@__PURE__*/ rootStringListQuery.pipe(
  /*@__PURE__*/ mapQuery((scopes) => scopes.map((s) => s.toUpperCase())),
);
type _RootStringListMap = Assert<Equal<UnwrapPlan<typeof mappedRootStrings>, Array<string>>>;

const mappedNullableStrings = /*@__PURE__*/ nullableStringListQuery.pipe(
  /*@__PURE__*/ mapQuery((scopes) => (scopes ?? []).length),
);
type _NullableStringListMap = Assert<Equal<UnwrapPlan<typeof mappedNullableStrings>, number>>;

const mappedNestedStrings = /*@__PURE__*/ nestedNullableStringListQuery.pipe(
  /*@__PURE__*/ mapQuery((rows) =>
    (rows ?? []).flatMap((row) => (row ?? []).filter((cell): cell is string => cell !== null)),
  ),
);
type _NestedStringListMap = Assert<Equal<UnwrapPlan<typeof mappedNestedStrings>, Array<string>>>;

const mappedEnumList = /*@__PURE__*/ enumListQuery.pipe(
  /*@__PURE__*/ mapQuery((modes) => modes.includes("WRITE")),
);
type _EnumListMap = Assert<Equal<UnwrapPlan<typeof mappedEnumList>, boolean>>;

const mappedUnknownList = /*@__PURE__*/ unknownListQuery.pipe(
  /*@__PURE__*/ mapQuery((items) => items.length),
);
type _UnknownListMap = Assert<Equal<UnwrapPlan<typeof mappedUnknownList>, number>>;

const mappedAnyList = /*@__PURE__*/ anyListQuery.pipe(
  /*@__PURE__*/ mapQuery((items) => items.length),
);
type _AnyListMap = Assert<Equal<UnwrapPlan<typeof mappedAnyList>, number>>;

const mappedRedactedList = /*@__PURE__*/ redactedListQuery.pipe(
  /*@__PURE__*/ mapQuery((tokens) => tokens.length),
);
type _RedactedListMap = Assert<Equal<UnwrapPlan<typeof mappedRedactedList>, number>>;

// Mapped object and OpaqueScalar projections stay opaque inside Query so
// chained Query.map / Query.filter match runtime mapImpl, while UnwrapPlan,
// Query.pages, and Query.items expose plain values.
// @ts-expect-error mapped single object stays opaque inside Query
type _NoMappedObjectSubfield = (typeof deployment)["id"];
const deploymentStatus = /*@__PURE__*/ deployment.pipe(
  /*@__PURE__*/ mapQuery((d) => d?.status ?? "NONE"),
);
type _ChainedSingleObjectMap = Assert<Equal<UnwrapPlan<typeof deploymentStatus>, string>>;
const flatMappedDeployment = /*@__PURE__*/ deployment.pipe(
  /*@__PURE__*/ flatMapQuery((d) => service.name.pipe(mapQuery((name) => ({ name, d })))),
);
type _FlatMappedSingleObject = Assert<
  Equal<
    UnwrapPlan<typeof flatMappedDeployment>,
    { name: string; d: { readonly id: string; readonly status: string } | null }
  >
>;

const mutableMappedObjects = /*@__PURE__*/ service.stars.pipe(
  /*@__PURE__*/ mapQuery((stars) => [{ stars }]),
);
// @ts-expect-error mapped array of objects stays opaque inside Query
type _NoMappedMutableObjArraySubfield = (typeof mutableMappedObjects)["stars"];
type _MutableMappedObjects = Assert<
  Equal<UnwrapPlan<typeof mutableMappedObjects>, Array<{ stars: number }>>
>;

declare const envQuery: Query<{
  readonly id: string;
  readonly config: OpaqueScalar<FakeSettings>;
} | null>;
const envConfig = /*@__PURE__*/ envQuery.pipe(/*@__PURE__*/ mapQuery((env) => env.config));
// @ts-expect-error projected OpaqueScalar from single object stays opaque inside Query
type _NoProjectedSingleOpaqueSubfield = (typeof envConfig)["entries"];
type _ProjectedSingleOpaqueUnwrap = Assert<
  Equal<UnwrapPlan<typeof envConfig>, FakeSettings | null>
>;
const envConfigKeys = /*@__PURE__*/ envConfig.pipe(
  /*@__PURE__*/ mapQuery((cfg) => Object.keys(cfg?.entries ?? {})),
);
type _ProjectedSingleOpaqueChainedMap = Assert<
  Equal<UnwrapPlan<typeof envConfigKeys>, Array<string>>
>;

declare const envListQuery: Query<
  ReadonlyArray<{ readonly id: string; readonly config: OpaqueScalar<FakeSettings> }>,
  NotFound
>;
const projectedEnvs = /*@__PURE__*/ envListQuery.pipe(
  /*@__PURE__*/ mapQuery((env) => ({ id: env.id, config: env.config })),
);
// @ts-expect-error projected object list stays opaque inside Query
type _NoProjectedListSubfield = (typeof projectedEnvs)["id"];
const projectedEnvIds = /*@__PURE__*/ projectedEnvs.pipe(
  /*@__PURE__*/ mapQuery((items) => items.map((item) => item.id)),
);
type _ProjectedListChainedMap = Assert<Equal<UnwrapPlan<typeof projectedEnvIds>, Array<string>>>;
const filteredProjectedEnvs = /*@__PURE__*/ projectedEnvs.pipe(
  /*@__PURE__*/ filterQuery((item) =>
    item.pipe(/*@__PURE__*/ mapQuery((entry) => entry.id.length > 0)),
  ),
);
type _FilteredProjectedList = Assert<
  Equal<
    UnwrapPlan<typeof filteredProjectedEnvs>,
    ReadonlyArray<{ readonly id: string; readonly config: FakeSettings }>
  >
>;
const projectedEnvPages = /*@__PURE__*/ pagesQuery(projectedEnvs);
type _ProjectedEnvPages = Assert<
  Equal<
    Stream.Success<typeof projectedEnvPages>,
    ReadonlyArray<{ readonly id: string; readonly config: FakeSettings }>
  >
>;
const projectedEnvItems = /*@__PURE__*/ itemsQuery(projectedEnvs);
type _ProjectedEnvItems = Assert<
  Equal<
    Stream.Success<typeof projectedEnvItems>,
    { readonly id: string; readonly config: FakeSettings }
  >
>;
const filteredEnvItems = /*@__PURE__*/ itemsQuery(filteredProjectedEnvs);
type _FilteredEnvItems = Assert<
  Equal<
    Stream.Success<typeof filteredEnvItems>,
    { readonly id: string; readonly config: FakeSettings }
  >
>;

const envConfigs = /*@__PURE__*/ envListQuery.pipe(/*@__PURE__*/ mapQuery((env) => env.config));
// @ts-expect-error projected OpaqueScalar list stays opaque inside Query
type _NoProjectedOpaqueListSubfield = (typeof envConfigs)["entries"];
const envConfigCounts = /*@__PURE__*/ envConfigs.pipe(
  /*@__PURE__*/ mapQuery((configs) => configs.map((cfg) => Object.keys(cfg.entries ?? {}).length)),
);
type _ProjectedOpaqueListChainedMap = Assert<
  Equal<UnwrapPlan<typeof envConfigCounts>, Array<number>>
>;
const filteredEnvConfigs = /*@__PURE__*/ envConfigs.pipe(
  /*@__PURE__*/ filterQuery((cfg) =>
    cfg.pipe(/*@__PURE__*/ mapQuery((entry) => entry.entries !== undefined)),
  ),
);
type _FilteredOpaqueList = Assert<
  Equal<UnwrapPlan<typeof filteredEnvConfigs>, ReadonlyArray<FakeSettings>>
>;
const envConfigPages = /*@__PURE__*/ pagesQuery(envConfigs);
type _ProjectedOpaquePages = Assert<
  Equal<Stream.Success<typeof envConfigPages>, ReadonlyArray<FakeSettings>>
>;
const envConfigItems = /*@__PURE__*/ itemsQuery(envConfigs);
type _ProjectedOpaqueItems = Assert<Equal<Stream.Success<typeof envConfigItems>, FakeSettings>>;

// Exported generic helpers wrapping Query.map(select) + Query.items(...) must
// emit declarations cleanly without hitting TS5088 on unexported conditional helpers.
type EnvItem = { readonly id: string; readonly config: OpaqueScalar<FakeSettings> };
const projectEnvs = <Mapped>(
  source: Query<ReadonlyArray<EnvItem> | null, NotFound>,
  select: (env: Query<EnvItem>) => Mapped,
) => itemsQuery(source.pipe(mapQuery(select)));
const projectSingleEnv = <Mapped>(
  source: Query<EnvItem | null, NotFound>,
  select: (env: Query<EnvItem>) => Mapped,
) => source.pipe(mapQuery(select));
const wrapMap = <Value, Error>(source: Query<Value, Error>) =>
  source.pipe(mapQuery((value) => ({ value })));
export type _ProjectEnvs = typeof projectEnvs;
export type _ProjectSingleEnvFn = typeof projectSingleEnv;
export type _WrapMap = typeof wrapMap;
const projectedEnvStream = /*@__PURE__*/ projectEnvs(envListQuery, (env) => ({
  id: env.id,
  config: env.config,
}));
type _ProjectEnvsStream = Assert<
  Equal<
    Stream.Success<typeof projectedEnvStream>,
    { readonly id: string; readonly config: FakeSettings }
  >
>;
const projectedSingleEnv = /*@__PURE__*/ projectSingleEnv(envQuery, (env) => ({
  id: env.id,
  config: env.config,
}));
type _ProjectSingleEnv = Assert<
  Equal<
    UnwrapPlan<typeof projectedSingleEnv>,
    { readonly id: string; readonly config: FakeSettings } | null
  >
>;

// UnwrapOpaqueScalar edge cases: any, unknown, never, nullish unions, Redacted,
// mutable arrays, and mutable/readonly tuples.
type _UnwrapAny = Assert<StrictEqual<UnwrapOpaqueScalar<any>, any>>;
type _UnwrapUnknown = Assert<StrictEqual<UnwrapOpaqueScalar<unknown>, unknown>>;
type _UnwrapNever = Assert<StrictEqual<UnwrapOpaqueScalar<never>, never>>;
type _UnwrapNullishUnion = Assert<
  Equal<
    UnwrapOpaqueScalar<OpaqueScalar<FakeSettings> | null | undefined>,
    FakeSettings | null | undefined
  >
>;
type _UnwrapRedacted = Assert<
  Equal<
    UnwrapOpaqueScalar<Redacted.Redacted<Readonly<Record<string, string>>>>,
    Redacted.Redacted<Readonly<Record<string, string>>>
  >
>;
type _UnwrapMutableOpaqueArray = Assert<
  Equal<UnwrapOpaqueScalar<Array<OpaqueScalar<FakeSettings>>>, Array<FakeSettings>>
>;
type _UnwrapMutablePlainArray = Assert<Equal<UnwrapOpaqueScalar<Array<string>>, Array<string>>>;
type _UnwrapReadonlyTuple = Assert<
  Equal<
    UnwrapOpaqueScalar<readonly [OpaqueScalar<FakeSettings>, string]>,
    readonly [FakeSettings, string]
  >
>;
type _UnwrapMutableTuple = Assert<
  Equal<UnwrapOpaqueScalar<[OpaqueScalar<FakeSettings>, number]>, [FakeSettings, number]>
>;

// Query<unknown> and Query<never> stay non-callable and expose no sub-fields.
declare const unknownQuery: Query<unknown>;
declare const neverQuery: Query<never>;
const _nonCallableChecks = () => {
  // @ts-expect-error Query<unknown> is not callable
  unknownQuery({});
  // @ts-expect-error Query<never> is not callable
  neverQuery({});
};
export type _NonCallableChecks = typeof _nonCallableChecks;

// Exported generic ReadonlyArray<T> / Array<T> wrappers for mapQuery, flatMapQuery,
// pagesQuery, and itemsQuery must emit declarations cleanly without TS5088/TS4023.
const mapToReadonlyArray = <T>(source: Query<string>, fn: (s: string) => ReadonlyArray<T>) =>
  source.pipe(mapQuery(fn));
const mapToMutableArray = <T>(source: Query<string>, fn: (s: string) => Array<T>) =>
  source.pipe(mapQuery(fn));
const mapGenericReadonlyList = <Item, Mapped>(
  source: Query<ReadonlyArray<Item>>,
  select: (item: any) => Mapped,
) => source.pipe(mapQuery(select));
const mapGenericOpaqueList = <T>(source: Query<ReadonlyArray<OpaqueScalar<T>>>) =>
  source.pipe(mapQuery((v) => v));
const pagesGenericNestedList = <T>(source: Query<ReadonlyArray<ReadonlyArray<T>>>) =>
  pagesQuery(source);
const itemsGenericNestedList = <T>(source: Query<ReadonlyArray<ReadonlyArray<T>>>) =>
  itemsQuery(source);
const flatMapGenericReadonlyList = <T>(source: Query<ReadonlyArray<T>>) =>
  source.pipe(flatMapQuery((v) => ofQuery(v)));
const flatMapGenericMutableList = <T>(source: Query<Array<T>>) =>
  source.pipe(flatMapQuery((v) => ofQuery(v)));
const pagesGenericMutableNestedList = <T>(source: Query<ReadonlyArray<Array<T>>>) =>
  pagesQuery(source);
const itemsGenericMutableNestedList = <T>(source: Query<ReadonlyArray<Array<T>>>) =>
  itemsQuery(source);
export type _MapToReadonlyArray = typeof mapToReadonlyArray;
export type _MapToMutableArray = typeof mapToMutableArray;
export type _MapGenericReadonlyList = typeof mapGenericReadonlyList;
export type _MapGenericOpaqueList = typeof mapGenericOpaqueList;
export type _PagesGenericNestedList = typeof pagesGenericNestedList;
export type _ItemsGenericNestedList = typeof itemsGenericNestedList;
export type _FlatMapGenericReadonlyList = typeof flatMapGenericReadonlyList;
export type _FlatMapGenericMutableList = typeof flatMapGenericMutableList;
export type _PagesGenericMutableNestedList = typeof pagesGenericMutableNestedList;
export type _ItemsGenericMutableNestedList = typeof itemsGenericMutableNestedList;

// Piped flatMapQuery with named callbacks must infer Value from the source
// Query (NoInfer) for Query.map-projected objects as well as OpaqueScalar,
// nullable, and array fields.
declare const envNonNullQuery: Query<EnvItem, NotFound>;
declare const handleProjected: (env: { readonly id: string }) => Effect.Effect<string, RateLimited>;
declare const handleNullableProjected: (
  env: { readonly id: string } | null,
) => Effect.Effect<string, RateLimited>;
declare const handleSettings: (settings: FakeSettings) => Query<string, NotFound>;
declare const handleNullableAnnotations: (
  annotations: Readonly<Record<string, string>> | null,
) => Effect.Effect<number, RateLimited>;
declare const handleSnapshots: (snapshots: ReadonlyArray<FakeSettings>) => Query<number, NotFound>;
const flatMappedProjectedNamed = /*@__PURE__*/ envNonNullQuery.pipe(
  /*@__PURE__*/ mapQuery((e) => ({ id: e.id })),
  /*@__PURE__*/ flatMapQuery(handleProjected),
);
type _FlatMapProjectedNamed = Assert<Equal<UnwrapPlan<typeof flatMappedProjectedNamed>, string>>;
type _FlatMapProjectedNamedError = Assert<
  Equal<PlanError<typeof flatMappedProjectedNamed>, NotFound | RateLimited>
>;
const flatMappedNullableProjectedNamed = /*@__PURE__*/ envQuery.pipe(
  /*@__PURE__*/ mapQuery((e) => ({ id: e.id })),
  /*@__PURE__*/ flatMapQuery(handleNullableProjected),
);
type _FlatMapNullableProjectedNamed = Assert<
  Equal<UnwrapPlan<typeof flatMappedNullableProjectedNamed>, string>
>;
const flatMappedSettingsNamed = /*@__PURE__*/ resourceQuery.settings.pipe(
  /*@__PURE__*/ flatMapQuery(handleSettings),
);
type _FlatMapSettingsNamed = Assert<Equal<UnwrapPlan<typeof flatMappedSettingsNamed>, string>>;
const flatMappedNullableAnnotationsNamed = /*@__PURE__*/ resourceQuery.annotations.pipe(
  /*@__PURE__*/ flatMapQuery(handleNullableAnnotations),
);
type _FlatMapNullableAnnotationsNamed = Assert<
  Equal<UnwrapPlan<typeof flatMappedNullableAnnotationsNamed>, number>
>;
const flatMappedSnapshotsNamed = /*@__PURE__*/ resourceQuery.snapshots.pipe(
  /*@__PURE__*/ flatMapQuery(handleSnapshots),
);
type _FlatMapSnapshotsNamed = Assert<Equal<UnwrapPlan<typeof flatMappedSnapshotsNamed>, number>>;

// Generic callbacks (Effect.succeed, Query.of, Function.identity) and named
// mapQuery callbacks must block reverse inference without leaking sticky
// NoInfer<...> wrappers into UnwrapPlan, OpaqueMapped, or Query.fn.
declare const effectSucceed: typeof Effect.succeed;
declare const effectMap: typeof Effect.map;
declare const fnIdentity: typeof Function.identity;
declare const nullableSettingsQuery: Query<OpaqueScalar<FakeSettings> | null>;
declare const anyQuery: Query<any>;
declare const nullQuery: Query<null>;
declare const mapSettingsNamed: (settings: FakeSettings) => string;
declare const mapNullableSettingsNamed: (settings: FakeSettings | null) => string;

const _genericCallbackChecks = () => {
  const flatMappedEnvPiped = envNonNullQuery.pipe(flatMapQuery(effectSucceed));
  const flatMappedEnvDirect = flatMapQuery(envNonNullQuery, effectSucceed);
  const flatMappedSettingsSucceed = resourceQuery.settings.pipe(flatMapQuery(effectSucceed));
  const flatMappedSettingsOf = resourceQuery.settings.pipe(flatMapQuery(ofQuery));
  const flatMappedProjectedSucceed = envNonNullQuery.pipe(
    mapQuery((e) => ({ id: e.id })),
    flatMapQuery(effectSucceed),
  );
  const mappedNullableSettingsPiped = nullableSettingsQuery.pipe(mapQuery(fnIdentity));
  const mappedNullableSettingsDirect = mapQuery(nullableSettingsQuery, fnIdentity);

  const runFlatMappedEnvPiped = queryFn(() => flatMappedEnvPiped);
  const runFlatMappedEnvDirect = queryFn(() => flatMappedEnvDirect);
  const runMappedNullableSettingsPiped = queryFn(() => mappedNullableSettingsPiped);
  const runMappedNullableSettingsDirect = queryFn(() => mappedNullableSettingsDirect);
  const flatMappedEnvIdPiped = effectMap(runFlatMappedEnvPiped(), (e) => e.id);
  const flatMappedEnvIdDirect = effectMap(runFlatMappedEnvDirect(), (e) => e.id);

  type _FlatMapEnvPiped = Assert<StrictEqual<UnwrapPlan<typeof flatMappedEnvPiped>, EnvItem>>;
  type _FlatMapEnvDirect = Assert<StrictEqual<UnwrapPlan<typeof flatMappedEnvDirect>, EnvItem>>;
  type _FlatMapEnvIdPiped = Assert<
    StrictEqual<Effect.Success<typeof flatMappedEnvIdPiped>, string>
  >;
  type _FlatMapEnvIdDirect = Assert<
    StrictEqual<Effect.Success<typeof flatMappedEnvIdDirect>, string>
  >;
  type _FlatMapSettingsSucceed = Assert<
    StrictEqual<UnwrapPlan<typeof flatMappedSettingsSucceed>, FakeSettings>
  >;
  type _FlatMapSettingsOf = Assert<
    StrictEqual<UnwrapPlan<typeof flatMappedSettingsOf>, FakeSettings>
  >;
  type _FlatMapProjectedSucceed = Assert<
    StrictEqual<UnwrapPlan<typeof flatMappedProjectedSucceed>, { readonly id: string }>
  >;
  type _MapNullableSettingsPiped = Assert<
    StrictEqual<UnwrapPlan<typeof mappedNullableSettingsPiped>, FakeSettings | null>
  >;
  type _MapNullableSettingsDirect = Assert<
    StrictEqual<UnwrapPlan<typeof mappedNullableSettingsDirect>, FakeSettings | null>
  >;
  type _FnMappedNullableSettingsPiped = Assert<
    StrictEqual<
      Effect.Success<ReturnType<typeof runMappedNullableSettingsPiped>>,
      FakeSettings | null
    >
  >;
  type _FnMappedNullableSettingsDirect = Assert<
    StrictEqual<
      Effect.Success<ReturnType<typeof runMappedNullableSettingsDirect>>,
      FakeSettings | null
    >
  >;

  const mapNever = neverQuery.pipe(mapQuery(fnIdentity));
  const mapAny = anyQuery.pipe(mapQuery(fnIdentity));
  const mapUnknown = unknownQuery.pipe(mapQuery(fnIdentity));
  const mapNull = nullQuery.pipe(mapQuery(fnIdentity));
  const flatMapNever = neverQuery.pipe(flatMapQuery(effectSucceed));
  const flatMapAny = anyQuery.pipe(flatMapQuery(effectSucceed));
  const flatMapUnknown = unknownQuery.pipe(flatMapQuery(effectSucceed));
  const flatMapNull = nullQuery.pipe(flatMapQuery(effectSucceed));
  const mappedSettingsNamed = resourceQuery.settings.pipe(mapQuery(mapSettingsNamed));
  const mappedNullableSettingsNamed = nullableSettingsQuery.pipe(
    mapQuery(mapNullableSettingsNamed),
  );

  type _MapNever = Assert<StrictEqual<UnwrapPlan<typeof mapNever>, never>>;
  type _MapAny = Assert<StrictEqual<UnwrapPlan<typeof mapAny>, any>>;
  type _MapUnknown = Assert<StrictEqual<UnwrapPlan<typeof mapUnknown>, unknown>>;
  type _MapNull = Assert<StrictEqual<UnwrapPlan<typeof mapNull>, null>>;
  type _FlatMapNever = Assert<StrictEqual<UnwrapPlan<typeof flatMapNever>, never>>;
  type _FlatMapAny = Assert<StrictEqual<UnwrapPlan<typeof flatMapAny>, any>>;
  type _FlatMapUnknown = Assert<StrictEqual<UnwrapPlan<typeof flatMapUnknown>, unknown>>;
  type _FlatMapNull = Assert<StrictEqual<UnwrapPlan<typeof flatMapNull>, null>>;
  type _MapSettingsNamed = Assert<StrictEqual<UnwrapPlan<typeof mappedSettingsNamed>, string>>;
  type _MapNullableSettingsNamed = Assert<
    StrictEqual<UnwrapPlan<typeof mappedNullableSettingsNamed>, string>
  >;

  return [
    flatMappedEnvIdPiped,
    flatMappedEnvIdDirect,
    runMappedNullableSettingsPiped,
    runMappedNullableSettingsDirect,
    flatMappedSettingsSucceed,
    flatMappedSettingsOf,
    flatMappedProjectedSucceed,
    mapNever,
    mapAny,
    mapUnknown,
    mapNull,
    flatMapNever,
    flatMapAny,
    flatMapUnknown,
    flatMapNull,
    mappedSettingsNamed,
    mappedNullableSettingsNamed,
  ] as const;
};
const flatMapGenericSucceed = <T>(source: Query<T>) => source.pipe(flatMapQuery(effectSucceed));
const mapGenericIdentity = <T>(source: Query<T>) => source.pipe(mapQuery(fnIdentity));
export type _GenericCallbackChecks = typeof _genericCallbackChecks;
export type _FlatMapGenericSucceed = typeof flatMapGenericSucceed;
export type _MapGenericIdentity = typeof mapGenericIdentity;

// OpaqueMapped homomorphic array recursion, mixed unions, and chained
// Query.map -> Query.map -> Query.filter / Query.items / Query.pages.
type _OpaqueMappedAny = Assert<StrictEqual<OpaqueMapped<any>, any>>;
type _OpaqueMappedUnknown = Assert<StrictEqual<OpaqueMapped<unknown>, unknown>>;
type _OpaqueMappedNever = Assert<StrictEqual<OpaqueMapped<never>, never>>;
type _OpaqueMappedNullish = Assert<
  StrictEqual<
    OpaqueMapped<{ readonly a: number } | null | undefined>,
    OpaqueScalar<{ readonly a: number }> | null | undefined
  >
>;
type _OpaqueMappedMutableArray = Assert<
  StrictEqual<
    OpaqueMapped<Array<{ readonly a: number }>>,
    Array<OpaqueScalar<{ readonly a: number }>>
  >
>;
type _OpaqueMappedReadonlyArray = Assert<
  StrictEqual<
    OpaqueMapped<ReadonlyArray<{ readonly a: number }>>,
    ReadonlyArray<OpaqueScalar<{ readonly a: number }>>
  >
>;
type _OpaqueMappedNestedArray = Assert<
  StrictEqual<
    OpaqueMapped<Array<Array<{ readonly a: number }>>>,
    Array<Array<OpaqueScalar<{ readonly a: number }>>>
  >
>;
type _OpaqueMappedMutableTuple = Assert<
  StrictEqual<
    OpaqueMapped<[{ readonly a: number }, string]>,
    [OpaqueScalar<{ readonly a: number }>, string]
  >
>;
type _OpaqueMappedReadonlyTuple = Assert<
  StrictEqual<
    OpaqueMapped<readonly [{ readonly a: number }, number]>,
    readonly [OpaqueScalar<{ readonly a: number }>, number]
  >
>;
type _OpaqueMappedMixedUnion = Assert<
  StrictEqual<
    OpaqueMapped<{ readonly a: number } | OpaqueScalar<FakeSettings>>,
    OpaqueScalar<{ readonly a: number }> | OpaqueScalar<FakeSettings>
  >
>;
type _UnwrapOpaqueMappedMixedUnion = Assert<
  Equal<
    UnwrapOpaqueScalar<OpaqueMapped<{ readonly a: number } | OpaqueScalar<FakeSettings>>>,
    { readonly a: number } | FakeSettings
  >
>;
type _MapInputOpaqueMappedArray = Assert<
  Equal<MapInput<OpaqueMapped<Array<{ readonly a: number }>>>, Array<{ readonly a: number }>>
>;
type _MapInputOpaqueMappedObjOrArray = Assert<
  Equal<
    MapInput<OpaqueMapped<{ readonly a: number } | Array<{ readonly b: string }>>>,
    { readonly a: number } | Array<{ readonly b: string }>
  >
>;
type _MapInputOpaqueMappedMixedTuple = Assert<
  Equal<
    MapInput<OpaqueMapped<[{ readonly a: number }, Array<{ readonly b: string }>]>>,
    [{ readonly a: number }, Array<{ readonly b: string }>]
  >
>;

declare const envWithNameListQuery: Query<
  ReadonlyArray<{
    readonly id: string;
    readonly name: string;
    readonly config: OpaqueScalar<FakeSettings>;
  }>,
  NotFound
>;
const _opaqueMappedChainedChecks = () => {
  const doubleMapped = envWithNameListQuery.pipe(
    mapQuery((e) => ({ id: e.id, name: e.name })),
    mapQuery((items) => items.filter((i) => i.id !== "e2")),
  );
  // @ts-expect-error double-mapped object array stays opaque inside Query
  type _NoDoubleMappedSubfield = (typeof doubleMapped)["id"];
  const filteredDoubleMapped = doubleMapped.pipe(
    filterQuery((item) => item.pipe(mapQuery((i) => i.name.length > 0))),
  );
  const doubleMappedItems = itemsQuery(doubleMapped);
  const doubleMappedPages = pagesQuery(doubleMapped);
  const filteredDoubleMappedItems = itemsQuery(filteredDoubleMapped);

  type _DoubleMappedFilteredUnwrap = Assert<
    Equal<
      UnwrapPlan<typeof filteredDoubleMapped>,
      ReadonlyArray<{ readonly id: string; readonly name: string }>
    >
  >;
  type _DoubleMappedItems = Assert<
    Equal<Stream.Success<typeof doubleMappedItems>, { readonly id: string; readonly name: string }>
  >;
  type _DoubleMappedPages = Assert<
    Equal<
      Stream.Success<typeof doubleMappedPages>,
      ReadonlyArray<{ readonly id: string; readonly name: string }>
    >
  >;
  type _FilteredDoubleMappedItems = Assert<
    Equal<
      Stream.Success<typeof filteredDoubleMappedItems>,
      { readonly id: string; readonly name: string }
    >
  >;

  const scalarMappedArrayFiltered = service.stars
    .pipe(mapQuery((n) => [{ n }]))
    .pipe(filterQuery((item) => item.pipe(mapQuery((v) => v.n > 0))));
  type _ScalarMappedArrayFiltered = Assert<
    Equal<UnwrapPlan<typeof scalarMappedArrayFiltered>, ReadonlyArray<{ n: number }>>
  >;

  const mixedUnionMapped = service.stars.pipe(
    mapQuery((n) => (n > 0 ? { id: "a" } : (null as unknown as OpaqueScalar<FakeSettings>))),
  );
  type _MixedUnionMappedUnwrap = Assert<
    Equal<UnwrapPlan<typeof mixedUnionMapped>, { id: string } | FakeSettings>
  >;

  const literalFiltered = ofQuery(["a", "b"]).pipe(
    filterQuery((s) => s.pipe(mapQuery((v) => v === "a"))),
  );
  type _LiteralFiltered = Assert<Equal<UnwrapPlan<typeof literalFiltered>, ReadonlyArray<string>>>;

  return [
    filteredDoubleMapped,
    doubleMappedItems,
    doubleMappedPages,
    filteredDoubleMappedItems,
    scalarMappedArrayFiltered,
    mixedUnionMapped,
    literalFiltered,
  ] as const;
};
export type _OpaqueMappedChainedChecks = typeof _opaqueMappedChainedChecks;

type MappedItem<Mapped> = UnwrapOpaqueScalar<OpaqueMapped<UnwrapPlan<Mapped>>>;
const genericMappedItemCompat = <Mapped>(
  source: Query<ReadonlyArray<EnvItem> | null, NotFound>,
  select: (env: Query<EnvItem>) => Mapped,
): Stream.Stream<MappedItem<Mapped>, QueryError<NotFound> | GraphQLPaginationError, GqlTransport> =>
  itemsQuery(source.pipe(mapQuery(select)));
export type _GenericMappedItemCompat = typeof genericMappedItemCompat;
