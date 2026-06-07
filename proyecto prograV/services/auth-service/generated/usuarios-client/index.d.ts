
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model TipoUsuario
 * 
 */
export type TipoUsuario = $Result.DefaultSelection<Prisma.$TipoUsuarioPayload>
/**
 * Model Usuario
 * 
 */
export type Usuario = $Result.DefaultSelection<Prisma.$UsuarioPayload>
/**
 * Model Institucion
 * 
 */
export type Institucion = $Result.DefaultSelection<Prisma.$InstitucionPayload>
/**
 * Model UsuarioInstitucion
 * 
 */
export type UsuarioInstitucion = $Result.DefaultSelection<Prisma.$UsuarioInstitucionPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more TipoUsuarios
 * const tipoUsuarios = await prisma.tipoUsuario.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more TipoUsuarios
   * const tipoUsuarios = await prisma.tipoUsuario.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.tipoUsuario`: Exposes CRUD operations for the **TipoUsuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TipoUsuarios
    * const tipoUsuarios = await prisma.tipoUsuario.findMany()
    * ```
    */
  get tipoUsuario(): Prisma.TipoUsuarioDelegate<ExtArgs>;

  /**
   * `prisma.usuario`: Exposes CRUD operations for the **Usuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuario.findMany()
    * ```
    */
  get usuario(): Prisma.UsuarioDelegate<ExtArgs>;

  /**
   * `prisma.institucion`: Exposes CRUD operations for the **Institucion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Institucions
    * const institucions = await prisma.institucion.findMany()
    * ```
    */
  get institucion(): Prisma.InstitucionDelegate<ExtArgs>;

  /**
   * `prisma.usuarioInstitucion`: Exposes CRUD operations for the **UsuarioInstitucion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UsuarioInstitucions
    * const usuarioInstitucions = await prisma.usuarioInstitucion.findMany()
    * ```
    */
  get usuarioInstitucion(): Prisma.UsuarioInstitucionDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    TipoUsuario: 'TipoUsuario',
    Usuario: 'Usuario',
    Institucion: 'Institucion',
    UsuarioInstitucion: 'UsuarioInstitucion'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "tipoUsuario" | "usuario" | "institucion" | "usuarioInstitucion"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      TipoUsuario: {
        payload: Prisma.$TipoUsuarioPayload<ExtArgs>
        fields: Prisma.TipoUsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TipoUsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TipoUsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload>
          }
          findFirst: {
            args: Prisma.TipoUsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TipoUsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload>
          }
          findMany: {
            args: Prisma.TipoUsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload>[]
          }
          create: {
            args: Prisma.TipoUsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload>
          }
          createMany: {
            args: Prisma.TipoUsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.TipoUsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload>
          }
          update: {
            args: Prisma.TipoUsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload>
          }
          deleteMany: {
            args: Prisma.TipoUsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TipoUsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TipoUsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoUsuarioPayload>
          }
          aggregate: {
            args: Prisma.TipoUsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTipoUsuario>
          }
          groupBy: {
            args: Prisma.TipoUsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<TipoUsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.TipoUsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<TipoUsuarioCountAggregateOutputType> | number
          }
        }
      }
      Usuario: {
        payload: Prisma.$UsuarioPayload<ExtArgs>
        fields: Prisma.UsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findFirst: {
            args: Prisma.UsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findMany: {
            args: Prisma.UsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          create: {
            args: Prisma.UsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          createMany: {
            args: Prisma.UsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.UsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          update: {
            args: Prisma.UsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          aggregate: {
            args: Prisma.UsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuario>
          }
          groupBy: {
            args: Prisma.UsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioCountAggregateOutputType> | number
          }
        }
      }
      Institucion: {
        payload: Prisma.$InstitucionPayload<ExtArgs>
        fields: Prisma.InstitucionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InstitucionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InstitucionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload>
          }
          findFirst: {
            args: Prisma.InstitucionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InstitucionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload>
          }
          findMany: {
            args: Prisma.InstitucionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload>[]
          }
          create: {
            args: Prisma.InstitucionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload>
          }
          createMany: {
            args: Prisma.InstitucionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.InstitucionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload>
          }
          update: {
            args: Prisma.InstitucionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload>
          }
          deleteMany: {
            args: Prisma.InstitucionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InstitucionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.InstitucionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitucionPayload>
          }
          aggregate: {
            args: Prisma.InstitucionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInstitucion>
          }
          groupBy: {
            args: Prisma.InstitucionGroupByArgs<ExtArgs>
            result: $Utils.Optional<InstitucionGroupByOutputType>[]
          }
          count: {
            args: Prisma.InstitucionCountArgs<ExtArgs>
            result: $Utils.Optional<InstitucionCountAggregateOutputType> | number
          }
        }
      }
      UsuarioInstitucion: {
        payload: Prisma.$UsuarioInstitucionPayload<ExtArgs>
        fields: Prisma.UsuarioInstitucionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioInstitucionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioInstitucionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload>
          }
          findFirst: {
            args: Prisma.UsuarioInstitucionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioInstitucionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload>
          }
          findMany: {
            args: Prisma.UsuarioInstitucionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload>[]
          }
          create: {
            args: Prisma.UsuarioInstitucionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload>
          }
          createMany: {
            args: Prisma.UsuarioInstitucionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.UsuarioInstitucionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload>
          }
          update: {
            args: Prisma.UsuarioInstitucionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioInstitucionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioInstitucionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UsuarioInstitucionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioInstitucionPayload>
          }
          aggregate: {
            args: Prisma.UsuarioInstitucionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuarioInstitucion>
          }
          groupBy: {
            args: Prisma.UsuarioInstitucionGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioInstitucionGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioInstitucionCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioInstitucionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type TipoUsuarioCountOutputType
   */

  export type TipoUsuarioCountOutputType = {
    usuarios: number
  }

  export type TipoUsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | TipoUsuarioCountOutputTypeCountUsuariosArgs
  }

  // Custom InputTypes
  /**
   * TipoUsuarioCountOutputType without action
   */
  export type TipoUsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuarioCountOutputType
     */
    select?: TipoUsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TipoUsuarioCountOutputType without action
   */
  export type TipoUsuarioCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
  }


  /**
   * Count Type UsuarioCountOutputType
   */

  export type UsuarioCountOutputType = {
    instituciones: number
  }

  export type UsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instituciones?: boolean | UsuarioCountOutputTypeCountInstitucionesArgs
  }

  // Custom InputTypes
  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCountOutputType
     */
    select?: UsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountInstitucionesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioInstitucionWhereInput
  }


  /**
   * Count Type InstitucionCountOutputType
   */

  export type InstitucionCountOutputType = {
    usuarios: number
  }

  export type InstitucionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | InstitucionCountOutputTypeCountUsuariosArgs
  }

  // Custom InputTypes
  /**
   * InstitucionCountOutputType without action
   */
  export type InstitucionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstitucionCountOutputType
     */
    select?: InstitucionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InstitucionCountOutputType without action
   */
  export type InstitucionCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioInstitucionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model TipoUsuario
   */

  export type AggregateTipoUsuario = {
    _count: TipoUsuarioCountAggregateOutputType | null
    _avg: TipoUsuarioAvgAggregateOutputType | null
    _sum: TipoUsuarioSumAggregateOutputType | null
    _min: TipoUsuarioMinAggregateOutputType | null
    _max: TipoUsuarioMaxAggregateOutputType | null
  }

  export type TipoUsuarioAvgAggregateOutputType = {
    id: number | null
  }

  export type TipoUsuarioSumAggregateOutputType = {
    id: number | null
  }

  export type TipoUsuarioMinAggregateOutputType = {
    id: number | null
    nombre: string | null
  }

  export type TipoUsuarioMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
  }

  export type TipoUsuarioCountAggregateOutputType = {
    id: number
    nombre: number
    _all: number
  }


  export type TipoUsuarioAvgAggregateInputType = {
    id?: true
  }

  export type TipoUsuarioSumAggregateInputType = {
    id?: true
  }

  export type TipoUsuarioMinAggregateInputType = {
    id?: true
    nombre?: true
  }

  export type TipoUsuarioMaxAggregateInputType = {
    id?: true
    nombre?: true
  }

  export type TipoUsuarioCountAggregateInputType = {
    id?: true
    nombre?: true
    _all?: true
  }

  export type TipoUsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TipoUsuario to aggregate.
     */
    where?: TipoUsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoUsuarios to fetch.
     */
    orderBy?: TipoUsuarioOrderByWithRelationInput | TipoUsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TipoUsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoUsuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoUsuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TipoUsuarios
    **/
    _count?: true | TipoUsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TipoUsuarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TipoUsuarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TipoUsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TipoUsuarioMaxAggregateInputType
  }

  export type GetTipoUsuarioAggregateType<T extends TipoUsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateTipoUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTipoUsuario[P]>
      : GetScalarType<T[P], AggregateTipoUsuario[P]>
  }




  export type TipoUsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TipoUsuarioWhereInput
    orderBy?: TipoUsuarioOrderByWithAggregationInput | TipoUsuarioOrderByWithAggregationInput[]
    by: TipoUsuarioScalarFieldEnum[] | TipoUsuarioScalarFieldEnum
    having?: TipoUsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TipoUsuarioCountAggregateInputType | true
    _avg?: TipoUsuarioAvgAggregateInputType
    _sum?: TipoUsuarioSumAggregateInputType
    _min?: TipoUsuarioMinAggregateInputType
    _max?: TipoUsuarioMaxAggregateInputType
  }

  export type TipoUsuarioGroupByOutputType = {
    id: number
    nombre: string
    _count: TipoUsuarioCountAggregateOutputType | null
    _avg: TipoUsuarioAvgAggregateOutputType | null
    _sum: TipoUsuarioSumAggregateOutputType | null
    _min: TipoUsuarioMinAggregateOutputType | null
    _max: TipoUsuarioMaxAggregateOutputType | null
  }

  type GetTipoUsuarioGroupByPayload<T extends TipoUsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TipoUsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TipoUsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TipoUsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], TipoUsuarioGroupByOutputType[P]>
        }
      >
    >


  export type TipoUsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    usuarios?: boolean | TipoUsuario$usuariosArgs<ExtArgs>
    _count?: boolean | TipoUsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tipoUsuario"]>


  export type TipoUsuarioSelectScalar = {
    id?: boolean
    nombre?: boolean
  }

  export type TipoUsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | TipoUsuario$usuariosArgs<ExtArgs>
    _count?: boolean | TipoUsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $TipoUsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TipoUsuario"
    objects: {
      usuarios: Prisma.$UsuarioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
    }, ExtArgs["result"]["tipoUsuario"]>
    composites: {}
  }

  type TipoUsuarioGetPayload<S extends boolean | null | undefined | TipoUsuarioDefaultArgs> = $Result.GetResult<Prisma.$TipoUsuarioPayload, S>

  type TipoUsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TipoUsuarioFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TipoUsuarioCountAggregateInputType | true
    }

  export interface TipoUsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TipoUsuario'], meta: { name: 'TipoUsuario' } }
    /**
     * Find zero or one TipoUsuario that matches the filter.
     * @param {TipoUsuarioFindUniqueArgs} args - Arguments to find a TipoUsuario
     * @example
     * // Get one TipoUsuario
     * const tipoUsuario = await prisma.tipoUsuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TipoUsuarioFindUniqueArgs>(args: SelectSubset<T, TipoUsuarioFindUniqueArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TipoUsuario that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TipoUsuarioFindUniqueOrThrowArgs} args - Arguments to find a TipoUsuario
     * @example
     * // Get one TipoUsuario
     * const tipoUsuario = await prisma.tipoUsuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TipoUsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, TipoUsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TipoUsuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoUsuarioFindFirstArgs} args - Arguments to find a TipoUsuario
     * @example
     * // Get one TipoUsuario
     * const tipoUsuario = await prisma.tipoUsuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TipoUsuarioFindFirstArgs>(args?: SelectSubset<T, TipoUsuarioFindFirstArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TipoUsuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoUsuarioFindFirstOrThrowArgs} args - Arguments to find a TipoUsuario
     * @example
     * // Get one TipoUsuario
     * const tipoUsuario = await prisma.tipoUsuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TipoUsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, TipoUsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TipoUsuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoUsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TipoUsuarios
     * const tipoUsuarios = await prisma.tipoUsuario.findMany()
     * 
     * // Get first 10 TipoUsuarios
     * const tipoUsuarios = await prisma.tipoUsuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tipoUsuarioWithIdOnly = await prisma.tipoUsuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TipoUsuarioFindManyArgs>(args?: SelectSubset<T, TipoUsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TipoUsuario.
     * @param {TipoUsuarioCreateArgs} args - Arguments to create a TipoUsuario.
     * @example
     * // Create one TipoUsuario
     * const TipoUsuario = await prisma.tipoUsuario.create({
     *   data: {
     *     // ... data to create a TipoUsuario
     *   }
     * })
     * 
     */
    create<T extends TipoUsuarioCreateArgs>(args: SelectSubset<T, TipoUsuarioCreateArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TipoUsuarios.
     * @param {TipoUsuarioCreateManyArgs} args - Arguments to create many TipoUsuarios.
     * @example
     * // Create many TipoUsuarios
     * const tipoUsuario = await prisma.tipoUsuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TipoUsuarioCreateManyArgs>(args?: SelectSubset<T, TipoUsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a TipoUsuario.
     * @param {TipoUsuarioDeleteArgs} args - Arguments to delete one TipoUsuario.
     * @example
     * // Delete one TipoUsuario
     * const TipoUsuario = await prisma.tipoUsuario.delete({
     *   where: {
     *     // ... filter to delete one TipoUsuario
     *   }
     * })
     * 
     */
    delete<T extends TipoUsuarioDeleteArgs>(args: SelectSubset<T, TipoUsuarioDeleteArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TipoUsuario.
     * @param {TipoUsuarioUpdateArgs} args - Arguments to update one TipoUsuario.
     * @example
     * // Update one TipoUsuario
     * const tipoUsuario = await prisma.tipoUsuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TipoUsuarioUpdateArgs>(args: SelectSubset<T, TipoUsuarioUpdateArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TipoUsuarios.
     * @param {TipoUsuarioDeleteManyArgs} args - Arguments to filter TipoUsuarios to delete.
     * @example
     * // Delete a few TipoUsuarios
     * const { count } = await prisma.tipoUsuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TipoUsuarioDeleteManyArgs>(args?: SelectSubset<T, TipoUsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TipoUsuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoUsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TipoUsuarios
     * const tipoUsuario = await prisma.tipoUsuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TipoUsuarioUpdateManyArgs>(args: SelectSubset<T, TipoUsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TipoUsuario.
     * @param {TipoUsuarioUpsertArgs} args - Arguments to update or create a TipoUsuario.
     * @example
     * // Update or create a TipoUsuario
     * const tipoUsuario = await prisma.tipoUsuario.upsert({
     *   create: {
     *     // ... data to create a TipoUsuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TipoUsuario we want to update
     *   }
     * })
     */
    upsert<T extends TipoUsuarioUpsertArgs>(args: SelectSubset<T, TipoUsuarioUpsertArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TipoUsuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoUsuarioCountArgs} args - Arguments to filter TipoUsuarios to count.
     * @example
     * // Count the number of TipoUsuarios
     * const count = await prisma.tipoUsuario.count({
     *   where: {
     *     // ... the filter for the TipoUsuarios we want to count
     *   }
     * })
    **/
    count<T extends TipoUsuarioCountArgs>(
      args?: Subset<T, TipoUsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TipoUsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TipoUsuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoUsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TipoUsuarioAggregateArgs>(args: Subset<T, TipoUsuarioAggregateArgs>): Prisma.PrismaPromise<GetTipoUsuarioAggregateType<T>>

    /**
     * Group by TipoUsuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoUsuarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TipoUsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TipoUsuarioGroupByArgs['orderBy'] }
        : { orderBy?: TipoUsuarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TipoUsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTipoUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TipoUsuario model
   */
  readonly fields: TipoUsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TipoUsuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TipoUsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuarios<T extends TipoUsuario$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, TipoUsuario$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TipoUsuario model
   */ 
  interface TipoUsuarioFieldRefs {
    readonly id: FieldRef<"TipoUsuario", 'Int'>
    readonly nombre: FieldRef<"TipoUsuario", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TipoUsuario findUnique
   */
  export type TipoUsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * Filter, which TipoUsuario to fetch.
     */
    where: TipoUsuarioWhereUniqueInput
  }

  /**
   * TipoUsuario findUniqueOrThrow
   */
  export type TipoUsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * Filter, which TipoUsuario to fetch.
     */
    where: TipoUsuarioWhereUniqueInput
  }

  /**
   * TipoUsuario findFirst
   */
  export type TipoUsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * Filter, which TipoUsuario to fetch.
     */
    where?: TipoUsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoUsuarios to fetch.
     */
    orderBy?: TipoUsuarioOrderByWithRelationInput | TipoUsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TipoUsuarios.
     */
    cursor?: TipoUsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoUsuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoUsuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TipoUsuarios.
     */
    distinct?: TipoUsuarioScalarFieldEnum | TipoUsuarioScalarFieldEnum[]
  }

  /**
   * TipoUsuario findFirstOrThrow
   */
  export type TipoUsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * Filter, which TipoUsuario to fetch.
     */
    where?: TipoUsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoUsuarios to fetch.
     */
    orderBy?: TipoUsuarioOrderByWithRelationInput | TipoUsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TipoUsuarios.
     */
    cursor?: TipoUsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoUsuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoUsuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TipoUsuarios.
     */
    distinct?: TipoUsuarioScalarFieldEnum | TipoUsuarioScalarFieldEnum[]
  }

  /**
   * TipoUsuario findMany
   */
  export type TipoUsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * Filter, which TipoUsuarios to fetch.
     */
    where?: TipoUsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoUsuarios to fetch.
     */
    orderBy?: TipoUsuarioOrderByWithRelationInput | TipoUsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TipoUsuarios.
     */
    cursor?: TipoUsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoUsuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoUsuarios.
     */
    skip?: number
    distinct?: TipoUsuarioScalarFieldEnum | TipoUsuarioScalarFieldEnum[]
  }

  /**
   * TipoUsuario create
   */
  export type TipoUsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a TipoUsuario.
     */
    data: XOR<TipoUsuarioCreateInput, TipoUsuarioUncheckedCreateInput>
  }

  /**
   * TipoUsuario createMany
   */
  export type TipoUsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TipoUsuarios.
     */
    data: TipoUsuarioCreateManyInput | TipoUsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TipoUsuario update
   */
  export type TipoUsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a TipoUsuario.
     */
    data: XOR<TipoUsuarioUpdateInput, TipoUsuarioUncheckedUpdateInput>
    /**
     * Choose, which TipoUsuario to update.
     */
    where: TipoUsuarioWhereUniqueInput
  }

  /**
   * TipoUsuario updateMany
   */
  export type TipoUsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TipoUsuarios.
     */
    data: XOR<TipoUsuarioUpdateManyMutationInput, TipoUsuarioUncheckedUpdateManyInput>
    /**
     * Filter which TipoUsuarios to update
     */
    where?: TipoUsuarioWhereInput
  }

  /**
   * TipoUsuario upsert
   */
  export type TipoUsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the TipoUsuario to update in case it exists.
     */
    where: TipoUsuarioWhereUniqueInput
    /**
     * In case the TipoUsuario found by the `where` argument doesn't exist, create a new TipoUsuario with this data.
     */
    create: XOR<TipoUsuarioCreateInput, TipoUsuarioUncheckedCreateInput>
    /**
     * In case the TipoUsuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TipoUsuarioUpdateInput, TipoUsuarioUncheckedUpdateInput>
  }

  /**
   * TipoUsuario delete
   */
  export type TipoUsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
    /**
     * Filter which TipoUsuario to delete.
     */
    where: TipoUsuarioWhereUniqueInput
  }

  /**
   * TipoUsuario deleteMany
   */
  export type TipoUsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TipoUsuarios to delete
     */
    where?: TipoUsuarioWhereInput
  }

  /**
   * TipoUsuario.usuarios
   */
  export type TipoUsuario$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    cursor?: UsuarioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * TipoUsuario without action
   */
  export type TipoUsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoUsuario
     */
    select?: TipoUsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoUsuarioInclude<ExtArgs> | null
  }


  /**
   * Model Usuario
   */

  export type AggregateUsuario = {
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  export type UsuarioAvgAggregateOutputType = {
    tipoUsuarioId: number | null
  }

  export type UsuarioSumAggregateOutputType = {
    tipoUsuarioId: number | null
  }

  export type UsuarioMinAggregateOutputType = {
    id: string | null
    email: string | null
    username: string | null
    password: string | null
    nombre: string | null
    apellido: string | null
    activo: boolean | null
    tipoUsuarioId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsuarioMaxAggregateOutputType = {
    id: string | null
    email: string | null
    username: string | null
    password: string | null
    nombre: string | null
    apellido: string | null
    activo: boolean | null
    tipoUsuarioId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsuarioCountAggregateOutputType = {
    id: number
    email: number
    username: number
    password: number
    nombre: number
    apellido: number
    activo: number
    tipoUsuarioId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UsuarioAvgAggregateInputType = {
    tipoUsuarioId?: true
  }

  export type UsuarioSumAggregateInputType = {
    tipoUsuarioId?: true
  }

  export type UsuarioMinAggregateInputType = {
    id?: true
    email?: true
    username?: true
    password?: true
    nombre?: true
    apellido?: true
    activo?: true
    tipoUsuarioId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsuarioMaxAggregateInputType = {
    id?: true
    email?: true
    username?: true
    password?: true
    nombre?: true
    apellido?: true
    activo?: true
    tipoUsuarioId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsuarioCountAggregateInputType = {
    id?: true
    email?: true
    username?: true
    password?: true
    nombre?: true
    apellido?: true
    activo?: true
    tipoUsuarioId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuario to aggregate.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Usuarios
    **/
    _count?: true | UsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsuarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsuarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioMaxAggregateInputType
  }

  export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuario[P]>
      : GetScalarType<T[P], AggregateUsuario[P]>
  }




  export type UsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithAggregationInput | UsuarioOrderByWithAggregationInput[]
    by: UsuarioScalarFieldEnum[] | UsuarioScalarFieldEnum
    having?: UsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioCountAggregateInputType | true
    _avg?: UsuarioAvgAggregateInputType
    _sum?: UsuarioSumAggregateInputType
    _min?: UsuarioMinAggregateInputType
    _max?: UsuarioMaxAggregateInputType
  }

  export type UsuarioGroupByOutputType = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo: boolean
    tipoUsuarioId: number
    createdAt: Date
    updatedAt: Date
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    username?: boolean
    password?: boolean
    nombre?: boolean
    apellido?: boolean
    activo?: boolean
    tipoUsuarioId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    tipoUsuario?: boolean | TipoUsuarioDefaultArgs<ExtArgs>
    instituciones?: boolean | Usuario$institucionesArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>


  export type UsuarioSelectScalar = {
    id?: boolean
    email?: boolean
    username?: boolean
    password?: boolean
    nombre?: boolean
    apellido?: boolean
    activo?: boolean
    tipoUsuarioId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tipoUsuario?: boolean | TipoUsuarioDefaultArgs<ExtArgs>
    instituciones?: boolean | Usuario$institucionesArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $UsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Usuario"
    objects: {
      tipoUsuario: Prisma.$TipoUsuarioPayload<ExtArgs>
      instituciones: Prisma.$UsuarioInstitucionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      username: string
      password: string
      nombre: string
      apellido: string
      activo: boolean
      tipoUsuarioId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["usuario"]>
    composites: {}
  }

  type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = $Result.GetResult<Prisma.$UsuarioPayload, S>

  type UsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UsuarioCountAggregateInputType | true
    }

  export interface UsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
    /**
     * Find zero or one Usuario that matches the filter.
     * @param {UsuarioFindUniqueArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioFindUniqueArgs>(args: SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Usuario that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UsuarioFindUniqueOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Usuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioFindFirstArgs>(args?: SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Usuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuario.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioWithIdOnly = await prisma.usuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioFindManyArgs>(args?: SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Usuario.
     * @param {UsuarioCreateArgs} args - Arguments to create a Usuario.
     * @example
     * // Create one Usuario
     * const Usuario = await prisma.usuario.create({
     *   data: {
     *     // ... data to create a Usuario
     *   }
     * })
     * 
     */
    create<T extends UsuarioCreateArgs>(args: SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Usuarios.
     * @param {UsuarioCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioCreateManyArgs>(args?: SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Usuario.
     * @param {UsuarioDeleteArgs} args - Arguments to delete one Usuario.
     * @example
     * // Delete one Usuario
     * const Usuario = await prisma.usuario.delete({
     *   where: {
     *     // ... filter to delete one Usuario
     *   }
     * })
     * 
     */
    delete<T extends UsuarioDeleteArgs>(args: SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Usuario.
     * @param {UsuarioUpdateArgs} args - Arguments to update one Usuario.
     * @example
     * // Update one Usuario
     * const usuario = await prisma.usuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioUpdateArgs>(args: SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Usuarios.
     * @param {UsuarioDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioDeleteManyArgs>(args?: SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioUpdateManyArgs>(args: SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Usuario.
     * @param {UsuarioUpsertArgs} args - Arguments to update or create a Usuario.
     * @example
     * // Update or create a Usuario
     * const usuario = await prisma.usuario.upsert({
     *   create: {
     *     // ... data to create a Usuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuario we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioUpsertArgs>(args: SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuario.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends UsuarioCountArgs>(
      args?: Subset<T, UsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioAggregateArgs>(args: Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

    /**
     * Group by Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Usuario model
   */
  readonly fields: UsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Usuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tipoUsuario<T extends TipoUsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TipoUsuarioDefaultArgs<ExtArgs>>): Prisma__TipoUsuarioClient<$Result.GetResult<Prisma.$TipoUsuarioPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    instituciones<T extends Usuario$institucionesArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$institucionesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Usuario model
   */ 
  interface UsuarioFieldRefs {
    readonly id: FieldRef<"Usuario", 'String'>
    readonly email: FieldRef<"Usuario", 'String'>
    readonly username: FieldRef<"Usuario", 'String'>
    readonly password: FieldRef<"Usuario", 'String'>
    readonly nombre: FieldRef<"Usuario", 'String'>
    readonly apellido: FieldRef<"Usuario", 'String'>
    readonly activo: FieldRef<"Usuario", 'Boolean'>
    readonly tipoUsuarioId: FieldRef<"Usuario", 'Int'>
    readonly createdAt: FieldRef<"Usuario", 'DateTime'>
    readonly updatedAt: FieldRef<"Usuario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Usuario findUnique
   */
  export type UsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findUniqueOrThrow
   */
  export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findFirst
   */
  export type UsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findFirstOrThrow
   */
  export type UsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findMany
   */
  export type UsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuarios to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario create
   */
  export type UsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Usuario.
     */
    data: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
  }

  /**
   * Usuario createMany
   */
  export type UsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario update
   */
  export type UsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Usuario.
     */
    data: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
    /**
     * Choose, which Usuario to update.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario updateMany
   */
  export type UsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
  }

  /**
   * Usuario upsert
   */
  export type UsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Usuario to update in case it exists.
     */
    where: UsuarioWhereUniqueInput
    /**
     * In case the Usuario found by the `where` argument doesn't exist, create a new Usuario with this data.
     */
    create: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
    /**
     * In case the Usuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
  }

  /**
   * Usuario delete
   */
  export type UsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter which Usuario to delete.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario deleteMany
   */
  export type UsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuarios to delete
     */
    where?: UsuarioWhereInput
  }

  /**
   * Usuario.instituciones
   */
  export type Usuario$institucionesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    where?: UsuarioInstitucionWhereInput
    orderBy?: UsuarioInstitucionOrderByWithRelationInput | UsuarioInstitucionOrderByWithRelationInput[]
    cursor?: UsuarioInstitucionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioInstitucionScalarFieldEnum | UsuarioInstitucionScalarFieldEnum[]
  }

  /**
   * Usuario without action
   */
  export type UsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
  }


  /**
   * Model Institucion
   */

  export type AggregateInstitucion = {
    _count: InstitucionCountAggregateOutputType | null
    _min: InstitucionMinAggregateOutputType | null
    _max: InstitucionMaxAggregateOutputType | null
  }

  export type InstitucionMinAggregateOutputType = {
    id: string | null
    nombre: string | null
    codigo: string | null
    activo: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstitucionMaxAggregateOutputType = {
    id: string | null
    nombre: string | null
    codigo: string | null
    activo: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstitucionCountAggregateOutputType = {
    id: number
    nombre: number
    codigo: number
    activo: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InstitucionMinAggregateInputType = {
    id?: true
    nombre?: true
    codigo?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstitucionMaxAggregateInputType = {
    id?: true
    nombre?: true
    codigo?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstitucionCountAggregateInputType = {
    id?: true
    nombre?: true
    codigo?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InstitucionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Institucion to aggregate.
     */
    where?: InstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institucions to fetch.
     */
    orderBy?: InstitucionOrderByWithRelationInput | InstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institucions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Institucions
    **/
    _count?: true | InstitucionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InstitucionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InstitucionMaxAggregateInputType
  }

  export type GetInstitucionAggregateType<T extends InstitucionAggregateArgs> = {
        [P in keyof T & keyof AggregateInstitucion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInstitucion[P]>
      : GetScalarType<T[P], AggregateInstitucion[P]>
  }




  export type InstitucionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstitucionWhereInput
    orderBy?: InstitucionOrderByWithAggregationInput | InstitucionOrderByWithAggregationInput[]
    by: InstitucionScalarFieldEnum[] | InstitucionScalarFieldEnum
    having?: InstitucionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InstitucionCountAggregateInputType | true
    _min?: InstitucionMinAggregateInputType
    _max?: InstitucionMaxAggregateInputType
  }

  export type InstitucionGroupByOutputType = {
    id: string
    nombre: string
    codigo: string
    activo: boolean
    createdAt: Date
    updatedAt: Date
    _count: InstitucionCountAggregateOutputType | null
    _min: InstitucionMinAggregateOutputType | null
    _max: InstitucionMaxAggregateOutputType | null
  }

  type GetInstitucionGroupByPayload<T extends InstitucionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InstitucionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InstitucionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InstitucionGroupByOutputType[P]>
            : GetScalarType<T[P], InstitucionGroupByOutputType[P]>
        }
      >
    >


  export type InstitucionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    codigo?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    usuarios?: boolean | Institucion$usuariosArgs<ExtArgs>
    _count?: boolean | InstitucionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["institucion"]>


  export type InstitucionSelectScalar = {
    id?: boolean
    nombre?: boolean
    codigo?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InstitucionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | Institucion$usuariosArgs<ExtArgs>
    _count?: boolean | InstitucionCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $InstitucionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Institucion"
    objects: {
      usuarios: Prisma.$UsuarioInstitucionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nombre: string
      codigo: string
      activo: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["institucion"]>
    composites: {}
  }

  type InstitucionGetPayload<S extends boolean | null | undefined | InstitucionDefaultArgs> = $Result.GetResult<Prisma.$InstitucionPayload, S>

  type InstitucionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<InstitucionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: InstitucionCountAggregateInputType | true
    }

  export interface InstitucionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Institucion'], meta: { name: 'Institucion' } }
    /**
     * Find zero or one Institucion that matches the filter.
     * @param {InstitucionFindUniqueArgs} args - Arguments to find a Institucion
     * @example
     * // Get one Institucion
     * const institucion = await prisma.institucion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InstitucionFindUniqueArgs>(args: SelectSubset<T, InstitucionFindUniqueArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Institucion that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {InstitucionFindUniqueOrThrowArgs} args - Arguments to find a Institucion
     * @example
     * // Get one Institucion
     * const institucion = await prisma.institucion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InstitucionFindUniqueOrThrowArgs>(args: SelectSubset<T, InstitucionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Institucion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstitucionFindFirstArgs} args - Arguments to find a Institucion
     * @example
     * // Get one Institucion
     * const institucion = await prisma.institucion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InstitucionFindFirstArgs>(args?: SelectSubset<T, InstitucionFindFirstArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Institucion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstitucionFindFirstOrThrowArgs} args - Arguments to find a Institucion
     * @example
     * // Get one Institucion
     * const institucion = await prisma.institucion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InstitucionFindFirstOrThrowArgs>(args?: SelectSubset<T, InstitucionFindFirstOrThrowArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Institucions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstitucionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Institucions
     * const institucions = await prisma.institucion.findMany()
     * 
     * // Get first 10 Institucions
     * const institucions = await prisma.institucion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const institucionWithIdOnly = await prisma.institucion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InstitucionFindManyArgs>(args?: SelectSubset<T, InstitucionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Institucion.
     * @param {InstitucionCreateArgs} args - Arguments to create a Institucion.
     * @example
     * // Create one Institucion
     * const Institucion = await prisma.institucion.create({
     *   data: {
     *     // ... data to create a Institucion
     *   }
     * })
     * 
     */
    create<T extends InstitucionCreateArgs>(args: SelectSubset<T, InstitucionCreateArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Institucions.
     * @param {InstitucionCreateManyArgs} args - Arguments to create many Institucions.
     * @example
     * // Create many Institucions
     * const institucion = await prisma.institucion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InstitucionCreateManyArgs>(args?: SelectSubset<T, InstitucionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Institucion.
     * @param {InstitucionDeleteArgs} args - Arguments to delete one Institucion.
     * @example
     * // Delete one Institucion
     * const Institucion = await prisma.institucion.delete({
     *   where: {
     *     // ... filter to delete one Institucion
     *   }
     * })
     * 
     */
    delete<T extends InstitucionDeleteArgs>(args: SelectSubset<T, InstitucionDeleteArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Institucion.
     * @param {InstitucionUpdateArgs} args - Arguments to update one Institucion.
     * @example
     * // Update one Institucion
     * const institucion = await prisma.institucion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InstitucionUpdateArgs>(args: SelectSubset<T, InstitucionUpdateArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Institucions.
     * @param {InstitucionDeleteManyArgs} args - Arguments to filter Institucions to delete.
     * @example
     * // Delete a few Institucions
     * const { count } = await prisma.institucion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InstitucionDeleteManyArgs>(args?: SelectSubset<T, InstitucionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Institucions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstitucionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Institucions
     * const institucion = await prisma.institucion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InstitucionUpdateManyArgs>(args: SelectSubset<T, InstitucionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Institucion.
     * @param {InstitucionUpsertArgs} args - Arguments to update or create a Institucion.
     * @example
     * // Update or create a Institucion
     * const institucion = await prisma.institucion.upsert({
     *   create: {
     *     // ... data to create a Institucion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Institucion we want to update
     *   }
     * })
     */
    upsert<T extends InstitucionUpsertArgs>(args: SelectSubset<T, InstitucionUpsertArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Institucions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstitucionCountArgs} args - Arguments to filter Institucions to count.
     * @example
     * // Count the number of Institucions
     * const count = await prisma.institucion.count({
     *   where: {
     *     // ... the filter for the Institucions we want to count
     *   }
     * })
    **/
    count<T extends InstitucionCountArgs>(
      args?: Subset<T, InstitucionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InstitucionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Institucion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstitucionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InstitucionAggregateArgs>(args: Subset<T, InstitucionAggregateArgs>): Prisma.PrismaPromise<GetInstitucionAggregateType<T>>

    /**
     * Group by Institucion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstitucionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InstitucionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InstitucionGroupByArgs['orderBy'] }
        : { orderBy?: InstitucionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InstitucionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInstitucionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Institucion model
   */
  readonly fields: InstitucionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Institucion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InstitucionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuarios<T extends Institucion$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, Institucion$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Institucion model
   */ 
  interface InstitucionFieldRefs {
    readonly id: FieldRef<"Institucion", 'String'>
    readonly nombre: FieldRef<"Institucion", 'String'>
    readonly codigo: FieldRef<"Institucion", 'String'>
    readonly activo: FieldRef<"Institucion", 'Boolean'>
    readonly createdAt: FieldRef<"Institucion", 'DateTime'>
    readonly updatedAt: FieldRef<"Institucion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Institucion findUnique
   */
  export type InstitucionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * Filter, which Institucion to fetch.
     */
    where: InstitucionWhereUniqueInput
  }

  /**
   * Institucion findUniqueOrThrow
   */
  export type InstitucionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * Filter, which Institucion to fetch.
     */
    where: InstitucionWhereUniqueInput
  }

  /**
   * Institucion findFirst
   */
  export type InstitucionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * Filter, which Institucion to fetch.
     */
    where?: InstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institucions to fetch.
     */
    orderBy?: InstitucionOrderByWithRelationInput | InstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Institucions.
     */
    cursor?: InstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institucions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Institucions.
     */
    distinct?: InstitucionScalarFieldEnum | InstitucionScalarFieldEnum[]
  }

  /**
   * Institucion findFirstOrThrow
   */
  export type InstitucionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * Filter, which Institucion to fetch.
     */
    where?: InstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institucions to fetch.
     */
    orderBy?: InstitucionOrderByWithRelationInput | InstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Institucions.
     */
    cursor?: InstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institucions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Institucions.
     */
    distinct?: InstitucionScalarFieldEnum | InstitucionScalarFieldEnum[]
  }

  /**
   * Institucion findMany
   */
  export type InstitucionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * Filter, which Institucions to fetch.
     */
    where?: InstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institucions to fetch.
     */
    orderBy?: InstitucionOrderByWithRelationInput | InstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Institucions.
     */
    cursor?: InstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institucions.
     */
    skip?: number
    distinct?: InstitucionScalarFieldEnum | InstitucionScalarFieldEnum[]
  }

  /**
   * Institucion create
   */
  export type InstitucionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * The data needed to create a Institucion.
     */
    data: XOR<InstitucionCreateInput, InstitucionUncheckedCreateInput>
  }

  /**
   * Institucion createMany
   */
  export type InstitucionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Institucions.
     */
    data: InstitucionCreateManyInput | InstitucionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Institucion update
   */
  export type InstitucionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * The data needed to update a Institucion.
     */
    data: XOR<InstitucionUpdateInput, InstitucionUncheckedUpdateInput>
    /**
     * Choose, which Institucion to update.
     */
    where: InstitucionWhereUniqueInput
  }

  /**
   * Institucion updateMany
   */
  export type InstitucionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Institucions.
     */
    data: XOR<InstitucionUpdateManyMutationInput, InstitucionUncheckedUpdateManyInput>
    /**
     * Filter which Institucions to update
     */
    where?: InstitucionWhereInput
  }

  /**
   * Institucion upsert
   */
  export type InstitucionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * The filter to search for the Institucion to update in case it exists.
     */
    where: InstitucionWhereUniqueInput
    /**
     * In case the Institucion found by the `where` argument doesn't exist, create a new Institucion with this data.
     */
    create: XOR<InstitucionCreateInput, InstitucionUncheckedCreateInput>
    /**
     * In case the Institucion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InstitucionUpdateInput, InstitucionUncheckedUpdateInput>
  }

  /**
   * Institucion delete
   */
  export type InstitucionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
    /**
     * Filter which Institucion to delete.
     */
    where: InstitucionWhereUniqueInput
  }

  /**
   * Institucion deleteMany
   */
  export type InstitucionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Institucions to delete
     */
    where?: InstitucionWhereInput
  }

  /**
   * Institucion.usuarios
   */
  export type Institucion$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    where?: UsuarioInstitucionWhereInput
    orderBy?: UsuarioInstitucionOrderByWithRelationInput | UsuarioInstitucionOrderByWithRelationInput[]
    cursor?: UsuarioInstitucionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioInstitucionScalarFieldEnum | UsuarioInstitucionScalarFieldEnum[]
  }

  /**
   * Institucion without action
   */
  export type InstitucionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institucion
     */
    select?: InstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstitucionInclude<ExtArgs> | null
  }


  /**
   * Model UsuarioInstitucion
   */

  export type AggregateUsuarioInstitucion = {
    _count: UsuarioInstitucionCountAggregateOutputType | null
    _min: UsuarioInstitucionMinAggregateOutputType | null
    _max: UsuarioInstitucionMaxAggregateOutputType | null
  }

  export type UsuarioInstitucionMinAggregateOutputType = {
    id: string | null
    usuarioId: string | null
    institucionId: string | null
    createdAt: Date | null
  }

  export type UsuarioInstitucionMaxAggregateOutputType = {
    id: string | null
    usuarioId: string | null
    institucionId: string | null
    createdAt: Date | null
  }

  export type UsuarioInstitucionCountAggregateOutputType = {
    id: number
    usuarioId: number
    institucionId: number
    createdAt: number
    _all: number
  }


  export type UsuarioInstitucionMinAggregateInputType = {
    id?: true
    usuarioId?: true
    institucionId?: true
    createdAt?: true
  }

  export type UsuarioInstitucionMaxAggregateInputType = {
    id?: true
    usuarioId?: true
    institucionId?: true
    createdAt?: true
  }

  export type UsuarioInstitucionCountAggregateInputType = {
    id?: true
    usuarioId?: true
    institucionId?: true
    createdAt?: true
    _all?: true
  }

  export type UsuarioInstitucionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsuarioInstitucion to aggregate.
     */
    where?: UsuarioInstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioInstitucions to fetch.
     */
    orderBy?: UsuarioInstitucionOrderByWithRelationInput | UsuarioInstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioInstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioInstitucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioInstitucions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UsuarioInstitucions
    **/
    _count?: true | UsuarioInstitucionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioInstitucionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioInstitucionMaxAggregateInputType
  }

  export type GetUsuarioInstitucionAggregateType<T extends UsuarioInstitucionAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuarioInstitucion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuarioInstitucion[P]>
      : GetScalarType<T[P], AggregateUsuarioInstitucion[P]>
  }




  export type UsuarioInstitucionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioInstitucionWhereInput
    orderBy?: UsuarioInstitucionOrderByWithAggregationInput | UsuarioInstitucionOrderByWithAggregationInput[]
    by: UsuarioInstitucionScalarFieldEnum[] | UsuarioInstitucionScalarFieldEnum
    having?: UsuarioInstitucionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioInstitucionCountAggregateInputType | true
    _min?: UsuarioInstitucionMinAggregateInputType
    _max?: UsuarioInstitucionMaxAggregateInputType
  }

  export type UsuarioInstitucionGroupByOutputType = {
    id: string
    usuarioId: string
    institucionId: string
    createdAt: Date
    _count: UsuarioInstitucionCountAggregateOutputType | null
    _min: UsuarioInstitucionMinAggregateOutputType | null
    _max: UsuarioInstitucionMaxAggregateOutputType | null
  }

  type GetUsuarioInstitucionGroupByPayload<T extends UsuarioInstitucionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioInstitucionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioInstitucionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioInstitucionGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioInstitucionGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioInstitucionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuarioId?: boolean
    institucionId?: boolean
    createdAt?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    institucion?: boolean | InstitucionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuarioInstitucion"]>


  export type UsuarioInstitucionSelectScalar = {
    id?: boolean
    usuarioId?: boolean
    institucionId?: boolean
    createdAt?: boolean
  }

  export type UsuarioInstitucionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    institucion?: boolean | InstitucionDefaultArgs<ExtArgs>
  }

  export type $UsuarioInstitucionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UsuarioInstitucion"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs>
      institucion: Prisma.$InstitucionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      usuarioId: string
      institucionId: string
      createdAt: Date
    }, ExtArgs["result"]["usuarioInstitucion"]>
    composites: {}
  }

  type UsuarioInstitucionGetPayload<S extends boolean | null | undefined | UsuarioInstitucionDefaultArgs> = $Result.GetResult<Prisma.$UsuarioInstitucionPayload, S>

  type UsuarioInstitucionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UsuarioInstitucionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UsuarioInstitucionCountAggregateInputType | true
    }

  export interface UsuarioInstitucionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UsuarioInstitucion'], meta: { name: 'UsuarioInstitucion' } }
    /**
     * Find zero or one UsuarioInstitucion that matches the filter.
     * @param {UsuarioInstitucionFindUniqueArgs} args - Arguments to find a UsuarioInstitucion
     * @example
     * // Get one UsuarioInstitucion
     * const usuarioInstitucion = await prisma.usuarioInstitucion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioInstitucionFindUniqueArgs>(args: SelectSubset<T, UsuarioInstitucionFindUniqueArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one UsuarioInstitucion that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UsuarioInstitucionFindUniqueOrThrowArgs} args - Arguments to find a UsuarioInstitucion
     * @example
     * // Get one UsuarioInstitucion
     * const usuarioInstitucion = await prisma.usuarioInstitucion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioInstitucionFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioInstitucionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first UsuarioInstitucion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioInstitucionFindFirstArgs} args - Arguments to find a UsuarioInstitucion
     * @example
     * // Get one UsuarioInstitucion
     * const usuarioInstitucion = await prisma.usuarioInstitucion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioInstitucionFindFirstArgs>(args?: SelectSubset<T, UsuarioInstitucionFindFirstArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first UsuarioInstitucion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioInstitucionFindFirstOrThrowArgs} args - Arguments to find a UsuarioInstitucion
     * @example
     * // Get one UsuarioInstitucion
     * const usuarioInstitucion = await prisma.usuarioInstitucion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioInstitucionFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioInstitucionFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more UsuarioInstitucions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioInstitucionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UsuarioInstitucions
     * const usuarioInstitucions = await prisma.usuarioInstitucion.findMany()
     * 
     * // Get first 10 UsuarioInstitucions
     * const usuarioInstitucions = await prisma.usuarioInstitucion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioInstitucionWithIdOnly = await prisma.usuarioInstitucion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioInstitucionFindManyArgs>(args?: SelectSubset<T, UsuarioInstitucionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a UsuarioInstitucion.
     * @param {UsuarioInstitucionCreateArgs} args - Arguments to create a UsuarioInstitucion.
     * @example
     * // Create one UsuarioInstitucion
     * const UsuarioInstitucion = await prisma.usuarioInstitucion.create({
     *   data: {
     *     // ... data to create a UsuarioInstitucion
     *   }
     * })
     * 
     */
    create<T extends UsuarioInstitucionCreateArgs>(args: SelectSubset<T, UsuarioInstitucionCreateArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many UsuarioInstitucions.
     * @param {UsuarioInstitucionCreateManyArgs} args - Arguments to create many UsuarioInstitucions.
     * @example
     * // Create many UsuarioInstitucions
     * const usuarioInstitucion = await prisma.usuarioInstitucion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioInstitucionCreateManyArgs>(args?: SelectSubset<T, UsuarioInstitucionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a UsuarioInstitucion.
     * @param {UsuarioInstitucionDeleteArgs} args - Arguments to delete one UsuarioInstitucion.
     * @example
     * // Delete one UsuarioInstitucion
     * const UsuarioInstitucion = await prisma.usuarioInstitucion.delete({
     *   where: {
     *     // ... filter to delete one UsuarioInstitucion
     *   }
     * })
     * 
     */
    delete<T extends UsuarioInstitucionDeleteArgs>(args: SelectSubset<T, UsuarioInstitucionDeleteArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one UsuarioInstitucion.
     * @param {UsuarioInstitucionUpdateArgs} args - Arguments to update one UsuarioInstitucion.
     * @example
     * // Update one UsuarioInstitucion
     * const usuarioInstitucion = await prisma.usuarioInstitucion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioInstitucionUpdateArgs>(args: SelectSubset<T, UsuarioInstitucionUpdateArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more UsuarioInstitucions.
     * @param {UsuarioInstitucionDeleteManyArgs} args - Arguments to filter UsuarioInstitucions to delete.
     * @example
     * // Delete a few UsuarioInstitucions
     * const { count } = await prisma.usuarioInstitucion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioInstitucionDeleteManyArgs>(args?: SelectSubset<T, UsuarioInstitucionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UsuarioInstitucions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioInstitucionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UsuarioInstitucions
     * const usuarioInstitucion = await prisma.usuarioInstitucion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioInstitucionUpdateManyArgs>(args: SelectSubset<T, UsuarioInstitucionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one UsuarioInstitucion.
     * @param {UsuarioInstitucionUpsertArgs} args - Arguments to update or create a UsuarioInstitucion.
     * @example
     * // Update or create a UsuarioInstitucion
     * const usuarioInstitucion = await prisma.usuarioInstitucion.upsert({
     *   create: {
     *     // ... data to create a UsuarioInstitucion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UsuarioInstitucion we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioInstitucionUpsertArgs>(args: SelectSubset<T, UsuarioInstitucionUpsertArgs<ExtArgs>>): Prisma__UsuarioInstitucionClient<$Result.GetResult<Prisma.$UsuarioInstitucionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of UsuarioInstitucions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioInstitucionCountArgs} args - Arguments to filter UsuarioInstitucions to count.
     * @example
     * // Count the number of UsuarioInstitucions
     * const count = await prisma.usuarioInstitucion.count({
     *   where: {
     *     // ... the filter for the UsuarioInstitucions we want to count
     *   }
     * })
    **/
    count<T extends UsuarioInstitucionCountArgs>(
      args?: Subset<T, UsuarioInstitucionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioInstitucionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UsuarioInstitucion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioInstitucionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioInstitucionAggregateArgs>(args: Subset<T, UsuarioInstitucionAggregateArgs>): Prisma.PrismaPromise<GetUsuarioInstitucionAggregateType<T>>

    /**
     * Group by UsuarioInstitucion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioInstitucionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioInstitucionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioInstitucionGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioInstitucionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioInstitucionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioInstitucionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UsuarioInstitucion model
   */
  readonly fields: UsuarioInstitucionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UsuarioInstitucion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioInstitucionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    institucion<T extends InstitucionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InstitucionDefaultArgs<ExtArgs>>): Prisma__InstitucionClient<$Result.GetResult<Prisma.$InstitucionPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UsuarioInstitucion model
   */ 
  interface UsuarioInstitucionFieldRefs {
    readonly id: FieldRef<"UsuarioInstitucion", 'String'>
    readonly usuarioId: FieldRef<"UsuarioInstitucion", 'String'>
    readonly institucionId: FieldRef<"UsuarioInstitucion", 'String'>
    readonly createdAt: FieldRef<"UsuarioInstitucion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UsuarioInstitucion findUnique
   */
  export type UsuarioInstitucionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioInstitucion to fetch.
     */
    where: UsuarioInstitucionWhereUniqueInput
  }

  /**
   * UsuarioInstitucion findUniqueOrThrow
   */
  export type UsuarioInstitucionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioInstitucion to fetch.
     */
    where: UsuarioInstitucionWhereUniqueInput
  }

  /**
   * UsuarioInstitucion findFirst
   */
  export type UsuarioInstitucionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioInstitucion to fetch.
     */
    where?: UsuarioInstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioInstitucions to fetch.
     */
    orderBy?: UsuarioInstitucionOrderByWithRelationInput | UsuarioInstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsuarioInstitucions.
     */
    cursor?: UsuarioInstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioInstitucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioInstitucions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsuarioInstitucions.
     */
    distinct?: UsuarioInstitucionScalarFieldEnum | UsuarioInstitucionScalarFieldEnum[]
  }

  /**
   * UsuarioInstitucion findFirstOrThrow
   */
  export type UsuarioInstitucionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioInstitucion to fetch.
     */
    where?: UsuarioInstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioInstitucions to fetch.
     */
    orderBy?: UsuarioInstitucionOrderByWithRelationInput | UsuarioInstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsuarioInstitucions.
     */
    cursor?: UsuarioInstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioInstitucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioInstitucions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsuarioInstitucions.
     */
    distinct?: UsuarioInstitucionScalarFieldEnum | UsuarioInstitucionScalarFieldEnum[]
  }

  /**
   * UsuarioInstitucion findMany
   */
  export type UsuarioInstitucionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioInstitucions to fetch.
     */
    where?: UsuarioInstitucionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioInstitucions to fetch.
     */
    orderBy?: UsuarioInstitucionOrderByWithRelationInput | UsuarioInstitucionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UsuarioInstitucions.
     */
    cursor?: UsuarioInstitucionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioInstitucions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioInstitucions.
     */
    skip?: number
    distinct?: UsuarioInstitucionScalarFieldEnum | UsuarioInstitucionScalarFieldEnum[]
  }

  /**
   * UsuarioInstitucion create
   */
  export type UsuarioInstitucionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * The data needed to create a UsuarioInstitucion.
     */
    data: XOR<UsuarioInstitucionCreateInput, UsuarioInstitucionUncheckedCreateInput>
  }

  /**
   * UsuarioInstitucion createMany
   */
  export type UsuarioInstitucionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UsuarioInstitucions.
     */
    data: UsuarioInstitucionCreateManyInput | UsuarioInstitucionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UsuarioInstitucion update
   */
  export type UsuarioInstitucionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * The data needed to update a UsuarioInstitucion.
     */
    data: XOR<UsuarioInstitucionUpdateInput, UsuarioInstitucionUncheckedUpdateInput>
    /**
     * Choose, which UsuarioInstitucion to update.
     */
    where: UsuarioInstitucionWhereUniqueInput
  }

  /**
   * UsuarioInstitucion updateMany
   */
  export type UsuarioInstitucionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UsuarioInstitucions.
     */
    data: XOR<UsuarioInstitucionUpdateManyMutationInput, UsuarioInstitucionUncheckedUpdateManyInput>
    /**
     * Filter which UsuarioInstitucions to update
     */
    where?: UsuarioInstitucionWhereInput
  }

  /**
   * UsuarioInstitucion upsert
   */
  export type UsuarioInstitucionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * The filter to search for the UsuarioInstitucion to update in case it exists.
     */
    where: UsuarioInstitucionWhereUniqueInput
    /**
     * In case the UsuarioInstitucion found by the `where` argument doesn't exist, create a new UsuarioInstitucion with this data.
     */
    create: XOR<UsuarioInstitucionCreateInput, UsuarioInstitucionUncheckedCreateInput>
    /**
     * In case the UsuarioInstitucion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioInstitucionUpdateInput, UsuarioInstitucionUncheckedUpdateInput>
  }

  /**
   * UsuarioInstitucion delete
   */
  export type UsuarioInstitucionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
    /**
     * Filter which UsuarioInstitucion to delete.
     */
    where: UsuarioInstitucionWhereUniqueInput
  }

  /**
   * UsuarioInstitucion deleteMany
   */
  export type UsuarioInstitucionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsuarioInstitucions to delete
     */
    where?: UsuarioInstitucionWhereInput
  }

  /**
   * UsuarioInstitucion without action
   */
  export type UsuarioInstitucionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioInstitucion
     */
    select?: UsuarioInstitucionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInstitucionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const TipoUsuarioScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre'
  };

  export type TipoUsuarioScalarFieldEnum = (typeof TipoUsuarioScalarFieldEnum)[keyof typeof TipoUsuarioScalarFieldEnum]


  export const UsuarioScalarFieldEnum: {
    id: 'id',
    email: 'email',
    username: 'username',
    password: 'password',
    nombre: 'nombre',
    apellido: 'apellido',
    activo: 'activo',
    tipoUsuarioId: 'tipoUsuarioId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


  export const InstitucionScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    codigo: 'codigo',
    activo: 'activo',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InstitucionScalarFieldEnum = (typeof InstitucionScalarFieldEnum)[keyof typeof InstitucionScalarFieldEnum]


  export const UsuarioInstitucionScalarFieldEnum: {
    id: 'id',
    usuarioId: 'usuarioId',
    institucionId: 'institucionId',
    createdAt: 'createdAt'
  };

  export type UsuarioInstitucionScalarFieldEnum = (typeof UsuarioInstitucionScalarFieldEnum)[keyof typeof UsuarioInstitucionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type TipoUsuarioWhereInput = {
    AND?: TipoUsuarioWhereInput | TipoUsuarioWhereInput[]
    OR?: TipoUsuarioWhereInput[]
    NOT?: TipoUsuarioWhereInput | TipoUsuarioWhereInput[]
    id?: IntFilter<"TipoUsuario"> | number
    nombre?: StringFilter<"TipoUsuario"> | string
    usuarios?: UsuarioListRelationFilter
  }

  export type TipoUsuarioOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    usuarios?: UsuarioOrderByRelationAggregateInput
  }

  export type TipoUsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nombre?: string
    AND?: TipoUsuarioWhereInput | TipoUsuarioWhereInput[]
    OR?: TipoUsuarioWhereInput[]
    NOT?: TipoUsuarioWhereInput | TipoUsuarioWhereInput[]
    usuarios?: UsuarioListRelationFilter
  }, "id" | "nombre">

  export type TipoUsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    _count?: TipoUsuarioCountOrderByAggregateInput
    _avg?: TipoUsuarioAvgOrderByAggregateInput
    _max?: TipoUsuarioMaxOrderByAggregateInput
    _min?: TipoUsuarioMinOrderByAggregateInput
    _sum?: TipoUsuarioSumOrderByAggregateInput
  }

  export type TipoUsuarioScalarWhereWithAggregatesInput = {
    AND?: TipoUsuarioScalarWhereWithAggregatesInput | TipoUsuarioScalarWhereWithAggregatesInput[]
    OR?: TipoUsuarioScalarWhereWithAggregatesInput[]
    NOT?: TipoUsuarioScalarWhereWithAggregatesInput | TipoUsuarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TipoUsuario"> | number
    nombre?: StringWithAggregatesFilter<"TipoUsuario"> | string
  }

  export type UsuarioWhereInput = {
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    id?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    username?: StringFilter<"Usuario"> | string
    password?: StringFilter<"Usuario"> | string
    nombre?: StringFilter<"Usuario"> | string
    apellido?: StringFilter<"Usuario"> | string
    activo?: BoolFilter<"Usuario"> | boolean
    tipoUsuarioId?: IntFilter<"Usuario"> | number
    createdAt?: DateTimeFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeFilter<"Usuario"> | Date | string
    tipoUsuario?: XOR<TipoUsuarioRelationFilter, TipoUsuarioWhereInput>
    instituciones?: UsuarioInstitucionListRelationFilter
  }

  export type UsuarioOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    username?: SortOrder
    password?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    activo?: SortOrder
    tipoUsuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    tipoUsuario?: TipoUsuarioOrderByWithRelationInput
    instituciones?: UsuarioInstitucionOrderByRelationAggregateInput
  }

  export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    username?: string
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    password?: StringFilter<"Usuario"> | string
    nombre?: StringFilter<"Usuario"> | string
    apellido?: StringFilter<"Usuario"> | string
    activo?: BoolFilter<"Usuario"> | boolean
    tipoUsuarioId?: IntFilter<"Usuario"> | number
    createdAt?: DateTimeFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeFilter<"Usuario"> | Date | string
    tipoUsuario?: XOR<TipoUsuarioRelationFilter, TipoUsuarioWhereInput>
    instituciones?: UsuarioInstitucionListRelationFilter
  }, "id" | "email" | "username">

  export type UsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    username?: SortOrder
    password?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    activo?: SortOrder
    tipoUsuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UsuarioCountOrderByAggregateInput
    _avg?: UsuarioAvgOrderByAggregateInput
    _max?: UsuarioMaxOrderByAggregateInput
    _min?: UsuarioMinOrderByAggregateInput
    _sum?: UsuarioSumOrderByAggregateInput
  }

  export type UsuarioScalarWhereWithAggregatesInput = {
    AND?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    OR?: UsuarioScalarWhereWithAggregatesInput[]
    NOT?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Usuario"> | string
    email?: StringWithAggregatesFilter<"Usuario"> | string
    username?: StringWithAggregatesFilter<"Usuario"> | string
    password?: StringWithAggregatesFilter<"Usuario"> | string
    nombre?: StringWithAggregatesFilter<"Usuario"> | string
    apellido?: StringWithAggregatesFilter<"Usuario"> | string
    activo?: BoolWithAggregatesFilter<"Usuario"> | boolean
    tipoUsuarioId?: IntWithAggregatesFilter<"Usuario"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
  }

  export type InstitucionWhereInput = {
    AND?: InstitucionWhereInput | InstitucionWhereInput[]
    OR?: InstitucionWhereInput[]
    NOT?: InstitucionWhereInput | InstitucionWhereInput[]
    id?: StringFilter<"Institucion"> | string
    nombre?: StringFilter<"Institucion"> | string
    codigo?: StringFilter<"Institucion"> | string
    activo?: BoolFilter<"Institucion"> | boolean
    createdAt?: DateTimeFilter<"Institucion"> | Date | string
    updatedAt?: DateTimeFilter<"Institucion"> | Date | string
    usuarios?: UsuarioInstitucionListRelationFilter
  }

  export type InstitucionOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    codigo?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    usuarios?: UsuarioInstitucionOrderByRelationAggregateInput
  }

  export type InstitucionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    codigo?: string
    AND?: InstitucionWhereInput | InstitucionWhereInput[]
    OR?: InstitucionWhereInput[]
    NOT?: InstitucionWhereInput | InstitucionWhereInput[]
    nombre?: StringFilter<"Institucion"> | string
    activo?: BoolFilter<"Institucion"> | boolean
    createdAt?: DateTimeFilter<"Institucion"> | Date | string
    updatedAt?: DateTimeFilter<"Institucion"> | Date | string
    usuarios?: UsuarioInstitucionListRelationFilter
  }, "id" | "codigo">

  export type InstitucionOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    codigo?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InstitucionCountOrderByAggregateInput
    _max?: InstitucionMaxOrderByAggregateInput
    _min?: InstitucionMinOrderByAggregateInput
  }

  export type InstitucionScalarWhereWithAggregatesInput = {
    AND?: InstitucionScalarWhereWithAggregatesInput | InstitucionScalarWhereWithAggregatesInput[]
    OR?: InstitucionScalarWhereWithAggregatesInput[]
    NOT?: InstitucionScalarWhereWithAggregatesInput | InstitucionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Institucion"> | string
    nombre?: StringWithAggregatesFilter<"Institucion"> | string
    codigo?: StringWithAggregatesFilter<"Institucion"> | string
    activo?: BoolWithAggregatesFilter<"Institucion"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Institucion"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Institucion"> | Date | string
  }

  export type UsuarioInstitucionWhereInput = {
    AND?: UsuarioInstitucionWhereInput | UsuarioInstitucionWhereInput[]
    OR?: UsuarioInstitucionWhereInput[]
    NOT?: UsuarioInstitucionWhereInput | UsuarioInstitucionWhereInput[]
    id?: StringFilter<"UsuarioInstitucion"> | string
    usuarioId?: StringFilter<"UsuarioInstitucion"> | string
    institucionId?: StringFilter<"UsuarioInstitucion"> | string
    createdAt?: DateTimeFilter<"UsuarioInstitucion"> | Date | string
    usuario?: XOR<UsuarioRelationFilter, UsuarioWhereInput>
    institucion?: XOR<InstitucionRelationFilter, InstitucionWhereInput>
  }

  export type UsuarioInstitucionOrderByWithRelationInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    institucionId?: SortOrder
    createdAt?: SortOrder
    usuario?: UsuarioOrderByWithRelationInput
    institucion?: InstitucionOrderByWithRelationInput
  }

  export type UsuarioInstitucionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    usuarioId_institucionId?: UsuarioInstitucionUsuarioIdInstitucionIdCompoundUniqueInput
    AND?: UsuarioInstitucionWhereInput | UsuarioInstitucionWhereInput[]
    OR?: UsuarioInstitucionWhereInput[]
    NOT?: UsuarioInstitucionWhereInput | UsuarioInstitucionWhereInput[]
    usuarioId?: StringFilter<"UsuarioInstitucion"> | string
    institucionId?: StringFilter<"UsuarioInstitucion"> | string
    createdAt?: DateTimeFilter<"UsuarioInstitucion"> | Date | string
    usuario?: XOR<UsuarioRelationFilter, UsuarioWhereInput>
    institucion?: XOR<InstitucionRelationFilter, InstitucionWhereInput>
  }, "id" | "usuarioId_institucionId">

  export type UsuarioInstitucionOrderByWithAggregationInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    institucionId?: SortOrder
    createdAt?: SortOrder
    _count?: UsuarioInstitucionCountOrderByAggregateInput
    _max?: UsuarioInstitucionMaxOrderByAggregateInput
    _min?: UsuarioInstitucionMinOrderByAggregateInput
  }

  export type UsuarioInstitucionScalarWhereWithAggregatesInput = {
    AND?: UsuarioInstitucionScalarWhereWithAggregatesInput | UsuarioInstitucionScalarWhereWithAggregatesInput[]
    OR?: UsuarioInstitucionScalarWhereWithAggregatesInput[]
    NOT?: UsuarioInstitucionScalarWhereWithAggregatesInput | UsuarioInstitucionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"UsuarioInstitucion"> | string
    usuarioId?: StringWithAggregatesFilter<"UsuarioInstitucion"> | string
    institucionId?: StringWithAggregatesFilter<"UsuarioInstitucion"> | string
    createdAt?: DateTimeWithAggregatesFilter<"UsuarioInstitucion"> | Date | string
  }

  export type TipoUsuarioCreateInput = {
    nombre: string
    usuarios?: UsuarioCreateNestedManyWithoutTipoUsuarioInput
  }

  export type TipoUsuarioUncheckedCreateInput = {
    id?: number
    nombre: string
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutTipoUsuarioInput
  }

  export type TipoUsuarioUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    usuarios?: UsuarioUpdateManyWithoutTipoUsuarioNestedInput
  }

  export type TipoUsuarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    usuarios?: UsuarioUncheckedUpdateManyWithoutTipoUsuarioNestedInput
  }

  export type TipoUsuarioCreateManyInput = {
    id?: number
    nombre: string
  }

  export type TipoUsuarioUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type TipoUsuarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type UsuarioCreateInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    tipoUsuario: TipoUsuarioCreateNestedOneWithoutUsuariosInput
    instituciones?: UsuarioInstitucionCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    tipoUsuarioId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    instituciones?: UsuarioInstitucionUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tipoUsuario?: TipoUsuarioUpdateOneRequiredWithoutUsuariosNestedInput
    instituciones?: UsuarioInstitucionUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    tipoUsuarioId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instituciones?: UsuarioInstitucionUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateManyInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    tipoUsuarioId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UsuarioUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    tipoUsuarioId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstitucionCreateInput = {
    id: string
    nombre: string
    codigo: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    usuarios?: UsuarioInstitucionCreateNestedManyWithoutInstitucionInput
  }

  export type InstitucionUncheckedCreateInput = {
    id: string
    nombre: string
    codigo: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    usuarios?: UsuarioInstitucionUncheckedCreateNestedManyWithoutInstitucionInput
  }

  export type InstitucionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioInstitucionUpdateManyWithoutInstitucionNestedInput
  }

  export type InstitucionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioInstitucionUncheckedUpdateManyWithoutInstitucionNestedInput
  }

  export type InstitucionCreateManyInput = {
    id: string
    nombre: string
    codigo: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstitucionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstitucionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioInstitucionCreateInput = {
    id: string
    createdAt?: Date | string
    usuario: UsuarioCreateNestedOneWithoutInstitucionesInput
    institucion: InstitucionCreateNestedOneWithoutUsuariosInput
  }

  export type UsuarioInstitucionUncheckedCreateInput = {
    id: string
    usuarioId: string
    institucionId: string
    createdAt?: Date | string
  }

  export type UsuarioInstitucionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutInstitucionesNestedInput
    institucion?: InstitucionUpdateOneRequiredWithoutUsuariosNestedInput
  }

  export type UsuarioInstitucionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    institucionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioInstitucionCreateManyInput = {
    id: string
    usuarioId: string
    institucionId: string
    createdAt?: Date | string
  }

  export type UsuarioInstitucionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioInstitucionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    institucionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type UsuarioListRelationFilter = {
    every?: UsuarioWhereInput
    some?: UsuarioWhereInput
    none?: UsuarioWhereInput
  }

  export type UsuarioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TipoUsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
  }

  export type TipoUsuarioAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TipoUsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
  }

  export type TipoUsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
  }

  export type TipoUsuarioSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type TipoUsuarioRelationFilter = {
    is?: TipoUsuarioWhereInput
    isNot?: TipoUsuarioWhereInput
  }

  export type UsuarioInstitucionListRelationFilter = {
    every?: UsuarioInstitucionWhereInput
    some?: UsuarioInstitucionWhereInput
    none?: UsuarioInstitucionWhereInput
  }

  export type UsuarioInstitucionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    username?: SortOrder
    password?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    activo?: SortOrder
    tipoUsuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioAvgOrderByAggregateInput = {
    tipoUsuarioId?: SortOrder
  }

  export type UsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    username?: SortOrder
    password?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    activo?: SortOrder
    tipoUsuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    username?: SortOrder
    password?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    activo?: SortOrder
    tipoUsuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioSumOrderByAggregateInput = {
    tipoUsuarioId?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type InstitucionCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    codigo?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstitucionMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    codigo?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstitucionMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    codigo?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioRelationFilter = {
    is?: UsuarioWhereInput
    isNot?: UsuarioWhereInput
  }

  export type InstitucionRelationFilter = {
    is?: InstitucionWhereInput
    isNot?: InstitucionWhereInput
  }

  export type UsuarioInstitucionUsuarioIdInstitucionIdCompoundUniqueInput = {
    usuarioId: string
    institucionId: string
  }

  export type UsuarioInstitucionCountOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    institucionId?: SortOrder
    createdAt?: SortOrder
  }

  export type UsuarioInstitucionMaxOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    institucionId?: SortOrder
    createdAt?: SortOrder
  }

  export type UsuarioInstitucionMinOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    institucionId?: SortOrder
    createdAt?: SortOrder
  }

  export type UsuarioCreateNestedManyWithoutTipoUsuarioInput = {
    create?: XOR<UsuarioCreateWithoutTipoUsuarioInput, UsuarioUncheckedCreateWithoutTipoUsuarioInput> | UsuarioCreateWithoutTipoUsuarioInput[] | UsuarioUncheckedCreateWithoutTipoUsuarioInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTipoUsuarioInput | UsuarioCreateOrConnectWithoutTipoUsuarioInput[]
    createMany?: UsuarioCreateManyTipoUsuarioInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type UsuarioUncheckedCreateNestedManyWithoutTipoUsuarioInput = {
    create?: XOR<UsuarioCreateWithoutTipoUsuarioInput, UsuarioUncheckedCreateWithoutTipoUsuarioInput> | UsuarioCreateWithoutTipoUsuarioInput[] | UsuarioUncheckedCreateWithoutTipoUsuarioInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTipoUsuarioInput | UsuarioCreateOrConnectWithoutTipoUsuarioInput[]
    createMany?: UsuarioCreateManyTipoUsuarioInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type UsuarioUpdateManyWithoutTipoUsuarioNestedInput = {
    create?: XOR<UsuarioCreateWithoutTipoUsuarioInput, UsuarioUncheckedCreateWithoutTipoUsuarioInput> | UsuarioCreateWithoutTipoUsuarioInput[] | UsuarioUncheckedCreateWithoutTipoUsuarioInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTipoUsuarioInput | UsuarioCreateOrConnectWithoutTipoUsuarioInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutTipoUsuarioInput | UsuarioUpsertWithWhereUniqueWithoutTipoUsuarioInput[]
    createMany?: UsuarioCreateManyTipoUsuarioInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutTipoUsuarioInput | UsuarioUpdateWithWhereUniqueWithoutTipoUsuarioInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutTipoUsuarioInput | UsuarioUpdateManyWithWhereWithoutTipoUsuarioInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UsuarioUncheckedUpdateManyWithoutTipoUsuarioNestedInput = {
    create?: XOR<UsuarioCreateWithoutTipoUsuarioInput, UsuarioUncheckedCreateWithoutTipoUsuarioInput> | UsuarioCreateWithoutTipoUsuarioInput[] | UsuarioUncheckedCreateWithoutTipoUsuarioInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTipoUsuarioInput | UsuarioCreateOrConnectWithoutTipoUsuarioInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutTipoUsuarioInput | UsuarioUpsertWithWhereUniqueWithoutTipoUsuarioInput[]
    createMany?: UsuarioCreateManyTipoUsuarioInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutTipoUsuarioInput | UsuarioUpdateWithWhereUniqueWithoutTipoUsuarioInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutTipoUsuarioInput | UsuarioUpdateManyWithWhereWithoutTipoUsuarioInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type TipoUsuarioCreateNestedOneWithoutUsuariosInput = {
    create?: XOR<TipoUsuarioCreateWithoutUsuariosInput, TipoUsuarioUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: TipoUsuarioCreateOrConnectWithoutUsuariosInput
    connect?: TipoUsuarioWhereUniqueInput
  }

  export type UsuarioInstitucionCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutUsuarioInput, UsuarioInstitucionUncheckedCreateWithoutUsuarioInput> | UsuarioInstitucionCreateWithoutUsuarioInput[] | UsuarioInstitucionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutUsuarioInput | UsuarioInstitucionCreateOrConnectWithoutUsuarioInput[]
    createMany?: UsuarioInstitucionCreateManyUsuarioInputEnvelope
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
  }

  export type UsuarioInstitucionUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutUsuarioInput, UsuarioInstitucionUncheckedCreateWithoutUsuarioInput> | UsuarioInstitucionCreateWithoutUsuarioInput[] | UsuarioInstitucionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutUsuarioInput | UsuarioInstitucionCreateOrConnectWithoutUsuarioInput[]
    createMany?: UsuarioInstitucionCreateManyUsuarioInputEnvelope
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type TipoUsuarioUpdateOneRequiredWithoutUsuariosNestedInput = {
    create?: XOR<TipoUsuarioCreateWithoutUsuariosInput, TipoUsuarioUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: TipoUsuarioCreateOrConnectWithoutUsuariosInput
    upsert?: TipoUsuarioUpsertWithoutUsuariosInput
    connect?: TipoUsuarioWhereUniqueInput
    update?: XOR<XOR<TipoUsuarioUpdateToOneWithWhereWithoutUsuariosInput, TipoUsuarioUpdateWithoutUsuariosInput>, TipoUsuarioUncheckedUpdateWithoutUsuariosInput>
  }

  export type UsuarioInstitucionUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutUsuarioInput, UsuarioInstitucionUncheckedCreateWithoutUsuarioInput> | UsuarioInstitucionCreateWithoutUsuarioInput[] | UsuarioInstitucionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutUsuarioInput | UsuarioInstitucionCreateOrConnectWithoutUsuarioInput[]
    upsert?: UsuarioInstitucionUpsertWithWhereUniqueWithoutUsuarioInput | UsuarioInstitucionUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: UsuarioInstitucionCreateManyUsuarioInputEnvelope
    set?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    disconnect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    delete?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    update?: UsuarioInstitucionUpdateWithWhereUniqueWithoutUsuarioInput | UsuarioInstitucionUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: UsuarioInstitucionUpdateManyWithWhereWithoutUsuarioInput | UsuarioInstitucionUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: UsuarioInstitucionScalarWhereInput | UsuarioInstitucionScalarWhereInput[]
  }

  export type UsuarioInstitucionUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutUsuarioInput, UsuarioInstitucionUncheckedCreateWithoutUsuarioInput> | UsuarioInstitucionCreateWithoutUsuarioInput[] | UsuarioInstitucionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutUsuarioInput | UsuarioInstitucionCreateOrConnectWithoutUsuarioInput[]
    upsert?: UsuarioInstitucionUpsertWithWhereUniqueWithoutUsuarioInput | UsuarioInstitucionUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: UsuarioInstitucionCreateManyUsuarioInputEnvelope
    set?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    disconnect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    delete?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    update?: UsuarioInstitucionUpdateWithWhereUniqueWithoutUsuarioInput | UsuarioInstitucionUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: UsuarioInstitucionUpdateManyWithWhereWithoutUsuarioInput | UsuarioInstitucionUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: UsuarioInstitucionScalarWhereInput | UsuarioInstitucionScalarWhereInput[]
  }

  export type UsuarioInstitucionCreateNestedManyWithoutInstitucionInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutInstitucionInput, UsuarioInstitucionUncheckedCreateWithoutInstitucionInput> | UsuarioInstitucionCreateWithoutInstitucionInput[] | UsuarioInstitucionUncheckedCreateWithoutInstitucionInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutInstitucionInput | UsuarioInstitucionCreateOrConnectWithoutInstitucionInput[]
    createMany?: UsuarioInstitucionCreateManyInstitucionInputEnvelope
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
  }

  export type UsuarioInstitucionUncheckedCreateNestedManyWithoutInstitucionInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutInstitucionInput, UsuarioInstitucionUncheckedCreateWithoutInstitucionInput> | UsuarioInstitucionCreateWithoutInstitucionInput[] | UsuarioInstitucionUncheckedCreateWithoutInstitucionInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutInstitucionInput | UsuarioInstitucionCreateOrConnectWithoutInstitucionInput[]
    createMany?: UsuarioInstitucionCreateManyInstitucionInputEnvelope
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
  }

  export type UsuarioInstitucionUpdateManyWithoutInstitucionNestedInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutInstitucionInput, UsuarioInstitucionUncheckedCreateWithoutInstitucionInput> | UsuarioInstitucionCreateWithoutInstitucionInput[] | UsuarioInstitucionUncheckedCreateWithoutInstitucionInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutInstitucionInput | UsuarioInstitucionCreateOrConnectWithoutInstitucionInput[]
    upsert?: UsuarioInstitucionUpsertWithWhereUniqueWithoutInstitucionInput | UsuarioInstitucionUpsertWithWhereUniqueWithoutInstitucionInput[]
    createMany?: UsuarioInstitucionCreateManyInstitucionInputEnvelope
    set?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    disconnect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    delete?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    update?: UsuarioInstitucionUpdateWithWhereUniqueWithoutInstitucionInput | UsuarioInstitucionUpdateWithWhereUniqueWithoutInstitucionInput[]
    updateMany?: UsuarioInstitucionUpdateManyWithWhereWithoutInstitucionInput | UsuarioInstitucionUpdateManyWithWhereWithoutInstitucionInput[]
    deleteMany?: UsuarioInstitucionScalarWhereInput | UsuarioInstitucionScalarWhereInput[]
  }

  export type UsuarioInstitucionUncheckedUpdateManyWithoutInstitucionNestedInput = {
    create?: XOR<UsuarioInstitucionCreateWithoutInstitucionInput, UsuarioInstitucionUncheckedCreateWithoutInstitucionInput> | UsuarioInstitucionCreateWithoutInstitucionInput[] | UsuarioInstitucionUncheckedCreateWithoutInstitucionInput[]
    connectOrCreate?: UsuarioInstitucionCreateOrConnectWithoutInstitucionInput | UsuarioInstitucionCreateOrConnectWithoutInstitucionInput[]
    upsert?: UsuarioInstitucionUpsertWithWhereUniqueWithoutInstitucionInput | UsuarioInstitucionUpsertWithWhereUniqueWithoutInstitucionInput[]
    createMany?: UsuarioInstitucionCreateManyInstitucionInputEnvelope
    set?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    disconnect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    delete?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    connect?: UsuarioInstitucionWhereUniqueInput | UsuarioInstitucionWhereUniqueInput[]
    update?: UsuarioInstitucionUpdateWithWhereUniqueWithoutInstitucionInput | UsuarioInstitucionUpdateWithWhereUniqueWithoutInstitucionInput[]
    updateMany?: UsuarioInstitucionUpdateManyWithWhereWithoutInstitucionInput | UsuarioInstitucionUpdateManyWithWhereWithoutInstitucionInput[]
    deleteMany?: UsuarioInstitucionScalarWhereInput | UsuarioInstitucionScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutInstitucionesInput = {
    create?: XOR<UsuarioCreateWithoutInstitucionesInput, UsuarioUncheckedCreateWithoutInstitucionesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutInstitucionesInput
    connect?: UsuarioWhereUniqueInput
  }

  export type InstitucionCreateNestedOneWithoutUsuariosInput = {
    create?: XOR<InstitucionCreateWithoutUsuariosInput, InstitucionUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: InstitucionCreateOrConnectWithoutUsuariosInput
    connect?: InstitucionWhereUniqueInput
  }

  export type UsuarioUpdateOneRequiredWithoutInstitucionesNestedInput = {
    create?: XOR<UsuarioCreateWithoutInstitucionesInput, UsuarioUncheckedCreateWithoutInstitucionesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutInstitucionesInput
    upsert?: UsuarioUpsertWithoutInstitucionesInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutInstitucionesInput, UsuarioUpdateWithoutInstitucionesInput>, UsuarioUncheckedUpdateWithoutInstitucionesInput>
  }

  export type InstitucionUpdateOneRequiredWithoutUsuariosNestedInput = {
    create?: XOR<InstitucionCreateWithoutUsuariosInput, InstitucionUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: InstitucionCreateOrConnectWithoutUsuariosInput
    upsert?: InstitucionUpsertWithoutUsuariosInput
    connect?: InstitucionWhereUniqueInput
    update?: XOR<XOR<InstitucionUpdateToOneWithWhereWithoutUsuariosInput, InstitucionUpdateWithoutUsuariosInput>, InstitucionUncheckedUpdateWithoutUsuariosInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UsuarioCreateWithoutTipoUsuarioInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    instituciones?: UsuarioInstitucionCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutTipoUsuarioInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    instituciones?: UsuarioInstitucionUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutTipoUsuarioInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutTipoUsuarioInput, UsuarioUncheckedCreateWithoutTipoUsuarioInput>
  }

  export type UsuarioCreateManyTipoUsuarioInputEnvelope = {
    data: UsuarioCreateManyTipoUsuarioInput | UsuarioCreateManyTipoUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithWhereUniqueWithoutTipoUsuarioInput = {
    where: UsuarioWhereUniqueInput
    update: XOR<UsuarioUpdateWithoutTipoUsuarioInput, UsuarioUncheckedUpdateWithoutTipoUsuarioInput>
    create: XOR<UsuarioCreateWithoutTipoUsuarioInput, UsuarioUncheckedCreateWithoutTipoUsuarioInput>
  }

  export type UsuarioUpdateWithWhereUniqueWithoutTipoUsuarioInput = {
    where: UsuarioWhereUniqueInput
    data: XOR<UsuarioUpdateWithoutTipoUsuarioInput, UsuarioUncheckedUpdateWithoutTipoUsuarioInput>
  }

  export type UsuarioUpdateManyWithWhereWithoutTipoUsuarioInput = {
    where: UsuarioScalarWhereInput
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyWithoutTipoUsuarioInput>
  }

  export type UsuarioScalarWhereInput = {
    AND?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    OR?: UsuarioScalarWhereInput[]
    NOT?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    id?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    username?: StringFilter<"Usuario"> | string
    password?: StringFilter<"Usuario"> | string
    nombre?: StringFilter<"Usuario"> | string
    apellido?: StringFilter<"Usuario"> | string
    activo?: BoolFilter<"Usuario"> | boolean
    tipoUsuarioId?: IntFilter<"Usuario"> | number
    createdAt?: DateTimeFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeFilter<"Usuario"> | Date | string
  }

  export type TipoUsuarioCreateWithoutUsuariosInput = {
    nombre: string
  }

  export type TipoUsuarioUncheckedCreateWithoutUsuariosInput = {
    id?: number
    nombre: string
  }

  export type TipoUsuarioCreateOrConnectWithoutUsuariosInput = {
    where: TipoUsuarioWhereUniqueInput
    create: XOR<TipoUsuarioCreateWithoutUsuariosInput, TipoUsuarioUncheckedCreateWithoutUsuariosInput>
  }

  export type UsuarioInstitucionCreateWithoutUsuarioInput = {
    id: string
    createdAt?: Date | string
    institucion: InstitucionCreateNestedOneWithoutUsuariosInput
  }

  export type UsuarioInstitucionUncheckedCreateWithoutUsuarioInput = {
    id: string
    institucionId: string
    createdAt?: Date | string
  }

  export type UsuarioInstitucionCreateOrConnectWithoutUsuarioInput = {
    where: UsuarioInstitucionWhereUniqueInput
    create: XOR<UsuarioInstitucionCreateWithoutUsuarioInput, UsuarioInstitucionUncheckedCreateWithoutUsuarioInput>
  }

  export type UsuarioInstitucionCreateManyUsuarioInputEnvelope = {
    data: UsuarioInstitucionCreateManyUsuarioInput | UsuarioInstitucionCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type TipoUsuarioUpsertWithoutUsuariosInput = {
    update: XOR<TipoUsuarioUpdateWithoutUsuariosInput, TipoUsuarioUncheckedUpdateWithoutUsuariosInput>
    create: XOR<TipoUsuarioCreateWithoutUsuariosInput, TipoUsuarioUncheckedCreateWithoutUsuariosInput>
    where?: TipoUsuarioWhereInput
  }

  export type TipoUsuarioUpdateToOneWithWhereWithoutUsuariosInput = {
    where?: TipoUsuarioWhereInput
    data: XOR<TipoUsuarioUpdateWithoutUsuariosInput, TipoUsuarioUncheckedUpdateWithoutUsuariosInput>
  }

  export type TipoUsuarioUpdateWithoutUsuariosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type TipoUsuarioUncheckedUpdateWithoutUsuariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type UsuarioInstitucionUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: UsuarioInstitucionWhereUniqueInput
    update: XOR<UsuarioInstitucionUpdateWithoutUsuarioInput, UsuarioInstitucionUncheckedUpdateWithoutUsuarioInput>
    create: XOR<UsuarioInstitucionCreateWithoutUsuarioInput, UsuarioInstitucionUncheckedCreateWithoutUsuarioInput>
  }

  export type UsuarioInstitucionUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: UsuarioInstitucionWhereUniqueInput
    data: XOR<UsuarioInstitucionUpdateWithoutUsuarioInput, UsuarioInstitucionUncheckedUpdateWithoutUsuarioInput>
  }

  export type UsuarioInstitucionUpdateManyWithWhereWithoutUsuarioInput = {
    where: UsuarioInstitucionScalarWhereInput
    data: XOR<UsuarioInstitucionUpdateManyMutationInput, UsuarioInstitucionUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type UsuarioInstitucionScalarWhereInput = {
    AND?: UsuarioInstitucionScalarWhereInput | UsuarioInstitucionScalarWhereInput[]
    OR?: UsuarioInstitucionScalarWhereInput[]
    NOT?: UsuarioInstitucionScalarWhereInput | UsuarioInstitucionScalarWhereInput[]
    id?: StringFilter<"UsuarioInstitucion"> | string
    usuarioId?: StringFilter<"UsuarioInstitucion"> | string
    institucionId?: StringFilter<"UsuarioInstitucion"> | string
    createdAt?: DateTimeFilter<"UsuarioInstitucion"> | Date | string
  }

  export type UsuarioInstitucionCreateWithoutInstitucionInput = {
    id: string
    createdAt?: Date | string
    usuario: UsuarioCreateNestedOneWithoutInstitucionesInput
  }

  export type UsuarioInstitucionUncheckedCreateWithoutInstitucionInput = {
    id: string
    usuarioId: string
    createdAt?: Date | string
  }

  export type UsuarioInstitucionCreateOrConnectWithoutInstitucionInput = {
    where: UsuarioInstitucionWhereUniqueInput
    create: XOR<UsuarioInstitucionCreateWithoutInstitucionInput, UsuarioInstitucionUncheckedCreateWithoutInstitucionInput>
  }

  export type UsuarioInstitucionCreateManyInstitucionInputEnvelope = {
    data: UsuarioInstitucionCreateManyInstitucionInput | UsuarioInstitucionCreateManyInstitucionInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioInstitucionUpsertWithWhereUniqueWithoutInstitucionInput = {
    where: UsuarioInstitucionWhereUniqueInput
    update: XOR<UsuarioInstitucionUpdateWithoutInstitucionInput, UsuarioInstitucionUncheckedUpdateWithoutInstitucionInput>
    create: XOR<UsuarioInstitucionCreateWithoutInstitucionInput, UsuarioInstitucionUncheckedCreateWithoutInstitucionInput>
  }

  export type UsuarioInstitucionUpdateWithWhereUniqueWithoutInstitucionInput = {
    where: UsuarioInstitucionWhereUniqueInput
    data: XOR<UsuarioInstitucionUpdateWithoutInstitucionInput, UsuarioInstitucionUncheckedUpdateWithoutInstitucionInput>
  }

  export type UsuarioInstitucionUpdateManyWithWhereWithoutInstitucionInput = {
    where: UsuarioInstitucionScalarWhereInput
    data: XOR<UsuarioInstitucionUpdateManyMutationInput, UsuarioInstitucionUncheckedUpdateManyWithoutInstitucionInput>
  }

  export type UsuarioCreateWithoutInstitucionesInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    tipoUsuario: TipoUsuarioCreateNestedOneWithoutUsuariosInput
  }

  export type UsuarioUncheckedCreateWithoutInstitucionesInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    tipoUsuarioId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UsuarioCreateOrConnectWithoutInstitucionesInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutInstitucionesInput, UsuarioUncheckedCreateWithoutInstitucionesInput>
  }

  export type InstitucionCreateWithoutUsuariosInput = {
    id: string
    nombre: string
    codigo: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstitucionUncheckedCreateWithoutUsuariosInput = {
    id: string
    nombre: string
    codigo: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstitucionCreateOrConnectWithoutUsuariosInput = {
    where: InstitucionWhereUniqueInput
    create: XOR<InstitucionCreateWithoutUsuariosInput, InstitucionUncheckedCreateWithoutUsuariosInput>
  }

  export type UsuarioUpsertWithoutInstitucionesInput = {
    update: XOR<UsuarioUpdateWithoutInstitucionesInput, UsuarioUncheckedUpdateWithoutInstitucionesInput>
    create: XOR<UsuarioCreateWithoutInstitucionesInput, UsuarioUncheckedCreateWithoutInstitucionesInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutInstitucionesInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutInstitucionesInput, UsuarioUncheckedUpdateWithoutInstitucionesInput>
  }

  export type UsuarioUpdateWithoutInstitucionesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tipoUsuario?: TipoUsuarioUpdateOneRequiredWithoutUsuariosNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutInstitucionesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    tipoUsuarioId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstitucionUpsertWithoutUsuariosInput = {
    update: XOR<InstitucionUpdateWithoutUsuariosInput, InstitucionUncheckedUpdateWithoutUsuariosInput>
    create: XOR<InstitucionCreateWithoutUsuariosInput, InstitucionUncheckedCreateWithoutUsuariosInput>
    where?: InstitucionWhereInput
  }

  export type InstitucionUpdateToOneWithWhereWithoutUsuariosInput = {
    where?: InstitucionWhereInput
    data: XOR<InstitucionUpdateWithoutUsuariosInput, InstitucionUncheckedUpdateWithoutUsuariosInput>
  }

  export type InstitucionUpdateWithoutUsuariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstitucionUncheckedUpdateWithoutUsuariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioCreateManyTipoUsuarioInput = {
    id: string
    email: string
    username: string
    password: string
    nombre: string
    apellido: string
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UsuarioUpdateWithoutTipoUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instituciones?: UsuarioInstitucionUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutTipoUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instituciones?: UsuarioInstitucionUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateManyWithoutTipoUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioInstitucionCreateManyUsuarioInput = {
    id: string
    institucionId: string
    createdAt?: Date | string
  }

  export type UsuarioInstitucionUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    institucion?: InstitucionUpdateOneRequiredWithoutUsuariosNestedInput
  }

  export type UsuarioInstitucionUncheckedUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    institucionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioInstitucionUncheckedUpdateManyWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    institucionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioInstitucionCreateManyInstitucionInput = {
    id: string
    usuarioId: string
    createdAt?: Date | string
  }

  export type UsuarioInstitucionUpdateWithoutInstitucionInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutInstitucionesNestedInput
  }

  export type UsuarioInstitucionUncheckedUpdateWithoutInstitucionInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioInstitucionUncheckedUpdateManyWithoutInstitucionInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use TipoUsuarioCountOutputTypeDefaultArgs instead
     */
    export type TipoUsuarioCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TipoUsuarioCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UsuarioCountOutputTypeDefaultArgs instead
     */
    export type UsuarioCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UsuarioCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use InstitucionCountOutputTypeDefaultArgs instead
     */
    export type InstitucionCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = InstitucionCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TipoUsuarioDefaultArgs instead
     */
    export type TipoUsuarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TipoUsuarioDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UsuarioDefaultArgs instead
     */
    export type UsuarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UsuarioDefaultArgs<ExtArgs>
    /**
     * @deprecated Use InstitucionDefaultArgs instead
     */
    export type InstitucionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = InstitucionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UsuarioInstitucionDefaultArgs instead
     */
    export type UsuarioInstitucionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UsuarioInstitucionDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}