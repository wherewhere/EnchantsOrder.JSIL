/** @typedef {import("@types/winjs")} */
"use strict";

JSIL.DeclareNamespace("System.Security");
JSIL.DeclareNamespace("System.Security.Cryptography");

function runMain() {
    var asm = JSIL.GetAssembly("EnchantsOrder.JSIL", true);

    System.Byte.Parse = function (s) {
        return +s;
    }

    System.UInt32.prototype[new JSIL.MethodSignature(System.Int32, [System.UInt32]).GetNamedKey("CompareTo", true)] = function (value) {
        return System.UInt32.op_LessThan(this, value) ? -1
            : System.UInt32.op_GreaterThan(this, value) ? 1
                : 0;
    };

    System.UInt64.prototype[new JSIL.MethodSignature(System.Int32, [System.UInt64]).GetNamedKey("CompareTo", true)] = function (value) {
        return System.UInt64.op_LessThan(this, value) ? -1
            : System.UInt64.op_GreaterThan(this, value) ? 1
                : 0;
    };

    System.UInt64.$OverflowCheck = function (value) {
        if (System.UInt64.op_LessThan(value, System.UInt64.Create(0, 0, 0))
            || (System.UInt64.op_GreaterThan(value, System.UInt64.Create(16777215, 16777215, 65535)))) {
            throw new System.OverflowException("Arithmetic operation resulted in an overflow.");
        }
        return value;
    };

    System.Linq.Enumerable[new JSIL.MethodSignature("!!0", [System.Collections.Generic.IEnumerable$b1.Of("!!0")], ["TSource"]).GetNamedKey("Max$b1", true)] = function (TSource, source) {
        if (source === null) {
            throw new System.ArgumentNullException("source");
        }
        var value;
        var e = JSIL.GetEnumerator(source);
        try {
            if (!e.MoveNext()) {
                throw new System.InvalidOperationException("Sequence contains no elements.");
            }
            value = e.get_Current();
            while (e.MoveNext()) {
                var x = e.get_Current();
                if (TSource.__PublicInterface__.op_GreaterThan(x, value)) {
                    value = x;
                }
            }
        }
        finally {
            if (e !== null) {
                e.Dispose();
            }
        }
        return value;
    };

    System.Threading.Tasks.Task.prototype.then = function (onFulfilled, onRejected) {
        function continuationFunction(t) {
            if (t.IsCanceled) {
                if (onRejected) {
                    onRejected(new System.Threading.Tasks.TaskCanceledException(t));
                }
            }
            else if (t.IsFaulted) {
                if (onRejected) {
                    onRejected(t.Exception);
                }
            }
            else {
                if (onFulfilled) {
                    return onFulfilled();
                }
            }
        }
        return this.IsCompleted ? continuationFunction(this) : this.ContinueWith(continuationFunction);
    };
    System.Threading.Tasks.Task$b1.prototype.then = function (onFulfilled, onRejected) {
        function continuationFunction(t) {
            if (t.IsCanceled) {
                if (onRejected) {
                    onRejected(new System.Threading.Tasks.TaskCanceledException(t));
                }
            }
            else if (t.IsFaulted) {
                if (onRejected) {
                    onRejected(t.Exception);
                }
            }
            else {
                if (onFulfilled) {
                    return onFulfilled(t.Result);
                }
            }
        }
        return this.IsCompleted ? continuationFunction(this) : this.ContinueWith(continuationFunction);
    };

    var appends = [
        new JSIL.MethodSignature(System.Text.StringBuilder, [System.Char]).GetNamedKey("Append", true),
        new JSIL.MethodSignature(System.Text.StringBuilder, [System.UInt32]).GetNamedKey("Append", true),
        new JSIL.MethodSignature(System.Text.StringBuilder, [System.String]).GetNamedKey("Append", true),
        new JSIL.MethodSignature(System.Text.StringBuilder, [System.Object]).GetNamedKey("Append", true),
    ];
    for (var i = 0; i < appends.length; i++) {
        (function (name) {
            var original = System.Text.StringBuilder.prototype[name];
            if (original) {
                Object.defineProperty(System.Text.StringBuilder.prototype, name, {
                    configurable: true,
                    get: function () {
                        return function (value) {
                            return original.call(this, value) || this;
                        };
                    }
                });
            }
        })(appends[i]);
    }

    WinJS.Promise.prototype.GetAwaiter = function () {
        return ((new (EnchantsOrder.JSIL.Common.PromiseWrapper$b1.Of(System.Object))(this))).GetAwaiter();
    }
    if (typeof Promise !== "undefined") {
        Promise.prototype.GetAwaiter = WinJS.Promise.prototype.GetAwaiter;
    }

    JSIL.InvokeEntryPoint(asm, []);
};