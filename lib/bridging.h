#pragma once

#import <assert.h>
#import <js.h>
#import <stdlib.h>
#import <utf.h>

#import <AppKit/AppKit.h>
#import <Foundation/Foundation.h>
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>

#import "registry.h"

@protocol BareEventTarget

- (int32_t)eventMask;
- (void)setEventMask:(int32_t)mask;

@end

// These throw a JavaScript error for a value of the wrong type. Without them,
// V8 would abort the whole process.
static bool
bare_app_kit__read_number(js_env_t *env, js_value_t *value, const char *name) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, value, &type);
  assert(err == 0);

  if (type == js_number) return true;

  err = js_throw_type_errorf(env, NULL, "Expected a number for '%s'", name);
  assert(err == 0);

  return false;
}

static bool
bare_app_kit__read_bool(js_env_t *env, js_value_t *value, const char *name, bool *result) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, value, &type);
  assert(err == 0);

  if (type != js_boolean) {
    err = js_throw_type_errorf(env, NULL, "Expected a boolean for '%s'", name);
    assert(err == 0);

    return false;
  }

  err = js_get_value_bool(env, value, result);
  assert(err == 0);

  return true;
}

static bool
bare_app_kit__read_int32(js_env_t *env, js_value_t *value, const char *name, int32_t *result) {
  if (!bare_app_kit__read_number(env, value, name)) return false;

  int err = js_get_value_int32(env, value, result);
  assert(err == 0);

  return true;
}

static bool
bare_app_kit__read_uint32(js_env_t *env, js_value_t *value, const char *name, uint32_t *result) {
  if (!bare_app_kit__read_number(env, value, name)) return false;

  int err = js_get_value_uint32(env, value, result);
  assert(err == 0);

  return true;
}

static bool
bare_app_kit__read_double(js_env_t *env, js_value_t *value, const char *name, double *result) {
  if (!bare_app_kit__read_number(env, value, name)) return false;

  int err = js_get_value_double(env, value, result);
  assert(err == 0);

  return true;
}

// Building a JavaScript object is the most expensive thing a binding does, and
// a typed callback cannot do it. So the caller passes a buffer and the values
// are written into it. Reading the buffer needs no handle scope.
static bool
bare_app_kit__buffer(js_env_t *env, js_value_t *value, uint32_t offset, uint32_t count, double **result) {
  int err;

  bool is_arraybuffer;
  err = js_is_arraybuffer(env, value, &is_arraybuffer);
  assert(err == 0);

  if (!is_arraybuffer) return false;

  void *data;
  size_t len;
  err = js_get_arraybuffer_info(env, value, &data, &len);
  assert(err == 0);

  if ((uint64_t) offset + (uint64_t) count * sizeof(double) > len) return false;

  *result = (double *) ((uint8_t *) data + offset);

  return true;
}

static js_value_t *
bare_app_kit__from_string(js_env_t *env, NSString *string) {
  int err;

  js_value_t *result;

  if (string == nil) {
    err = js_get_null(env, &result);
    assert(err == 0);
  } else {
    err = js_create_string_utf8(env, (const utf8_t *) [string UTF8String], -1, &result);
    assert(err == 0);
  }

  return result;
}

static NSString *
bare_app_kit__to_string(js_env_t *env, js_value_t *value) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, value, &type);
  assert(err == 0);

  if (type == js_null || type == js_undefined) return nil;

  size_t len;
  err = js_get_value_string_utf8(env, value, NULL, 0, &len);
  assert(err == 0);

  len += 1 /* NULL */;

  char *data = malloc(len);

  err = js_get_value_string_utf8(env, value, (utf8_t *) data, len, &len);
  assert(err == 0);

  NSString *result = [[[NSString alloc] initWithBytes:data length:len encoding:NSUTF8StringEncoding] autorelease];

  free(data);

  return result;
}

static bool
bare_app_kit__is_nullish(js_env_t *env, js_value_t *value) {
  js_value_type_t type;
  int err = js_typeof(env, value, &type);
  assert(err == 0);

  return type == js_null || type == js_undefined;
}

static bool
bare_app_kit__read_string(js_env_t *env, js_value_t *value, const char *name, NSString **result) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, value, &type);
  assert(err == 0);

  if (type != js_string) {
    err = js_throw_type_errorf(env, NULL, "Expected a string for '%s'", name);
    assert(err == 0);

    return false;
  }

  *result = bare_app_kit__to_string(env, value);

  return true;
}

// A string, or `nil` for `null` and `undefined`.
static bool
bare_app_kit__read_nullable_string(js_env_t *env, js_value_t *value, const char *name, NSString **result) {
  if (!bare_app_kit__is_nullish(env, value)) return bare_app_kit__read_string(env, value, name, result);

  *result = nil;

  return true;
}

static bool
bare_app_kit__read_array(js_env_t *env, js_value_t *value, const char *name, uint32_t *len) {
  int err;

  bool is;
  err = js_is_array(env, value, &is);
  assert(err == 0);

  if (!is) {
    err = js_throw_type_errorf(env, NULL, "Expected an array for '%s'", name);
    assert(err == 0);

    return false;
  }

  err = js_get_array_length(env, value, len);
  assert(err == 0);

  return true;
}

static js_value_t *
bare_app_kit__element(js_env_t *env, js_value_t *array, uint32_t index) {
  js_value_t *result;
  int err = js_get_element(env, array, index, &result);
  assert(err == 0);

  return result;
}

// An object that is a `type`.
static bool
bare_app_kit__read_object(js_env_t *env, bare_foundation_registry_t *registry, js_value_t *value, const char *name, Class type, id *result) {
  void *object;
  if (bare_foundation_read_type(env, registry, value, name, type, &object) < 0) return false;

  *result = (__bridge id) object;

  return true;
}

// An object that is a `type`, or `nil` for `null` and `undefined`.
static bool
bare_app_kit__read_nullable_object(js_env_t *env, bare_foundation_registry_t *registry, js_value_t *value, const char *name, Class type, id *result) {
  if (!bare_app_kit__is_nullish(env, value)) return bare_app_kit__read_object(env, registry, value, name, type, result);

  *result = nil;

  return true;
}

static bool
bare_app_kit__read_int64(js_env_t *env, js_value_t *value, const char *name, int64_t *result) {
  if (!bare_app_kit__read_number(env, value, name)) return false;

  int err = js_get_value_int64(env, value, result);
  assert(err == 0);

  return true;
}

static js_value_t *
bare_app_kit__from_rect(js_env_t *env, NSRect rect) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_double(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("x", rect.origin.x)
  V("y", rect.origin.y)
  V("width", rect.size.width)
  V("height", rect.size.height)
#undef V

  return result;
}

static js_value_t *
bare_app_kit__from_size(js_env_t *env, NSSize size) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_double(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("width", size.width)
  V("height", size.height)
#undef V

  return result;
}

static bool
bare_app_kit__handler(js_env_t *env, js_value_t *receiver, const char *name, js_value_t **result) {
  int err = js_get_named_property(env, receiver, name, result);
  assert(err == 0);

  js_value_type_t type;
  err = js_typeof(env, *result, &type);
  assert(err == 0);

  return type == js_function;
}

// AppKit clears the layer of a layer-backed view, its transform included, when
// it builds the layer tree, without changing any frame. A view says when it is
// about to draw, which is after that, so the layer can be restored then.
#define BARE_APP_KIT_REPORTS_WILL_DRAW(bit) \
  -(void) viewWillDraw { \
    [super viewWillDraw]; \
\
    if ((mask & (bit)) == 0) return; \
\
    bare_app_kit__emit(env, ctx, "_onviewwilldraw"); \
  }

static void
bare_app_kit__emit(js_env_t *env, js_ref_t *ctx, const char *name) {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  js_value_t *receiver;
  err = js_get_reference_value(env, ctx, &receiver);
  assert(err == 0);

  // The context is weak, so it is empty once the wrapper has been collected.
  js_value_t *fn;

  if (receiver != NULL && bare_app_kit__handler(env, receiver, name, &fn)) {
    err = js_call_function(env, receiver, fn, 0, NULL, NULL);
    (void) err;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);
}

static js_value_t *
bare_app_kit__from_strings(js_env_t *env, NSArray<NSString *> *strings) {
  int err;

  js_value_t *result;
  err = js_create_array_with_length(env, strings.count, &result);
  assert(err == 0);

  for (NSUInteger i = 0, n = strings.count; i < n; i++) {
    err = js_set_element(env, result, (uint32_t) i, bare_app_kit__from_string(env, strings[i]));
    assert(err == 0);
  }

  return result;
}

static bool
bare_app_kit__read_strings(js_env_t *env, js_value_t *value, const char *name, NSArray<NSString *> **result) {
  uint32_t len;
  if (!bare_app_kit__read_array(env, value, name, &len)) return false;

  NSMutableArray<NSString *> *strings = [NSMutableArray arrayWithCapacity:len];

  for (uint32_t i = 0; i < len; i++) {
    NSString *string;
    if (!bare_app_kit__read_string(env, bare_app_kit__element(env, value, i), name, &string)) return false;

    [strings addObject:string];
  }

  *result = strings;

  return true;
}

static js_value_t *
bare_app_kit__from_index(js_env_t *env, NSInteger index) {
  int err;

  js_value_t *result;
  err = js_create_int32(env, index == NSNotFound ? -1 : (int32_t) index, &result);
  assert(err == 0);

  return result;
}

static js_value_t *
bare_app_kit__from_insets(js_env_t *env, NSEdgeInsets insets) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_double(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("top", insets.top)
  V("left", insets.left)
  V("bottom", insets.bottom)
  V("right", insets.right)
#undef V

  return result;
}

static js_value_t *
bare_app_kit__from_date(js_env_t *env, NSDate *date) {
  int err;

  js_value_t *result;

  if (date == nil) {
    err = js_get_null(env, &result);
    assert(err == 0);
  } else {
    err = js_create_double(env, date.timeIntervalSince1970 * 1000, &result);
    assert(err == 0);
  }

  return result;
}

// A date as milliseconds since the epoch.
static bool
bare_app_kit__read_date(js_env_t *env, js_value_t *value, const char *name, NSDate **result) {
  double milliseconds;
  if (!bare_app_kit__read_double(env, value, name, &milliseconds)) return false;

  *result = [NSDate dateWithTimeIntervalSince1970:milliseconds / 1000];

  return true;
}

static bool
bare_app_kit__read_nullable_date(js_env_t *env, js_value_t *value, const char *name, NSDate **result) {
  if (!bare_app_kit__is_nullish(env, value)) return bare_app_kit__read_date(env, value, name, result);

  *result = nil;

  return true;
}

static void
bare_app_kit__emit_int32(js_env_t *env, js_ref_t *ctx, const char *name, int32_t value) {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  js_value_t *receiver;
  err = js_get_reference_value(env, ctx, &receiver);
  assert(err == 0);

  js_value_t *fn;

  if (receiver != NULL && bare_app_kit__handler(env, receiver, name, &fn)) {
    js_value_t *argv[1];
    err = js_create_int32(env, value, &argv[0]);
    assert(err == 0);

    err = js_call_function(env, receiver, fn, 1, argv, NULL);
    (void) err;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);
}

static js_value_t *
bare_app_kit__from_url(js_env_t *env, NSURL *url) {
  return bare_app_kit__from_string(env, url == nil ? nil : url.absoluteString);
}

// JavaScript has already checked the URL, so it parses.
static bool
bare_app_kit__read_url(js_env_t *env, js_value_t *value, const char *name, NSURL **result) {
  NSString *string;
  if (!bare_app_kit__read_string(env, value, name, &string)) return false;

  *result = [NSURL URLWithString:string];

  return true;
}

static bool
bare_app_kit__read_nullable_url(js_env_t *env, js_value_t *value, const char *name, NSURL **result) {
  if (!bare_app_kit__is_nullish(env, value)) return bare_app_kit__read_url(env, value, name, result);

  *result = nil;

  return true;
}

static bool
bare_app_kit__read_urls(js_env_t *env, js_value_t *value, const char *name, NSArray<NSURL *> **result) {
  uint32_t len;
  if (!bare_app_kit__read_array(env, value, name, &len)) return false;

  NSMutableArray<NSURL *> *urls = [NSMutableArray arrayWithCapacity:len];

  for (uint32_t i = 0; i < len; i++) {
    NSURL *url;
    if (!bare_app_kit__read_url(env, bare_app_kit__element(env, value, i), name, &url)) return false;

    [urls addObject:url];
  }

  *result = urls;

  return true;
}

static js_value_t *
bare_app_kit__from_urls(js_env_t *env, NSArray<NSURL *> *urls) {
  int err;

  js_value_t *result;
  err = js_create_array_with_length(env, urls.count, &result);
  assert(err == 0);

  for (NSUInteger i = 0, n = urls.count; i < n; i++) {
    err = js_set_element(env, result, (uint32_t) i, bare_app_kit__from_url(env, urls[i]));
    assert(err == 0);
  }

  return result;
}

// A data source callback that throws must not leave an exception pending while
// AppKit carries on. It is reported like an uncaught exception from any other
// callback, and the return value says whether the call succeeded.
static bool
bare_app_kit__settle(js_env_t *env, int err) {
  if (err == 0) return true;

  js_value_t *exception;
  err = js_get_and_clear_last_exception(env, &exception);
  assert(err == 0);

  if (exception != NULL) {
    err = js_fatal_exception(env, exception);
    assert(err == 0);
  }

  return false;
}

// An `NSError` as a JavaScript error with its `code` and `domain`, or `null`.
static js_value_t *
bare_app_kit__from_error(js_env_t *env, NSError *error) {
  int err;

  js_value_t *result;

  if (error == nil) {
    err = js_get_null(env, &result);
    assert(err == 0);

    return result;
  }

  js_value_t *message = bare_app_kit__from_string(env, error.localizedDescription);

  err = js_create_error(env, NULL, message, &result);
  assert(err == 0);

  js_value_t *code;
  err = js_create_int64(env, error.code, &code);
  assert(err == 0);

  err = js_set_named_property(env, result, "code", code);
  assert(err == 0);

  err = js_set_named_property(env, result, "domain", bare_app_kit__from_string(env, error.domain));
  assert(err == 0);

  return result;
}

// A completion block holds its function strongly until it has been called,
// once. `NULL` for a function that is `null`.
static js_ref_t *
bare_app_kit__completion(js_env_t *env, js_value_t *fn) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, fn, &type);
  assert(err == 0);

  if (type != js_function) return NULL;

  js_ref_t *ref;
  err = js_create_reference(env, fn, 1, &ref);
  assert(err == 0);

  return ref;
}

static void
bare_app_kit__complete(js_env_t *env, js_ref_t *ref, size_t argc, void (^arguments)(js_value_t *argv[])) {
  int err;

  if (ref == NULL) return;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  js_value_t *fn;
  err = js_get_reference_value(env, ref, &fn);
  assert(err == 0);

  js_value_t *global;
  err = js_get_global(env, &global);
  assert(err == 0);

  js_value_t *argv[argc > 0 ? argc : 1];
  arguments(argv);

  err = js_call_function(env, global, fn, argc, argv, NULL);
  bare_app_kit__settle(env, err);

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  err = js_delete_reference(env, ref);
  assert(err == 0);
}

// Calls the method `name` of the wrapper of `ctx` within the current handle
// scope, for an answer. `false` if the wrapper is gone or the call threw.
static bool
bare_app_kit__answer(js_env_t *env, js_ref_t *ctx, const char *name, size_t argc, js_value_t *argv[], js_value_t **result) {
  int err;

  js_value_t *receiver;
  err = js_get_reference_value(env, ctx, &receiver);
  assert(err == 0);

  js_value_t *fn;
  if (receiver == NULL || !bare_app_kit__handler(env, receiver, name, &fn)) return false;

  err = js_call_function(env, receiver, fn, argc, argv, result);

  return bare_app_kit__settle(env, err);
}

// An answer of the wrong type is reported as an exception that the answer threw
// would be, so that AppKit's own answer applies.
static bool
bare_app_kit__answered(js_env_t *env, bool read) {
  return bare_app_kit__settle(env, read ? 0 : -1);
}

// Throws an exception that AppKit raised as a JavaScript error.
static void
bare_app_kit__throw_exception(js_env_t *env, NSException *exception) {
  int err = js_throw_error(env, NULL, exception.reason.UTF8String);
  assert(err == 0);
}

// The answer of the wrapper of `ctx` as a boolean, or `fallback` if there is
// none.
static BOOL
bare_app_kit__answer_boolean(js_env_t *env, js_ref_t *ctx, const char *name, BOOL fallback) {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  bool answer = fallback;

  js_value_t *result;
  bool value;
  if (bare_app_kit__answer(env, ctx, name, 0, NULL, &result) && bare_app_kit__answered(env, bare_app_kit__read_bool(env, result, name, &value))) {
    answer = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return answer;
}

// Calls the method `name` of the wrapper of `ctx` with `object`, which reaches
// it as a tag.
static void
bare_app_kit__emit_object(js_env_t *env, js_ref_t *ctx, bare_foundation_registry_t *registry, const char *name, id object) {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  js_value_t *receiver;
  err = js_get_reference_value(env, ctx, &receiver);
  assert(err == 0);

  js_value_t *fn;

  if (receiver != NULL && bare_app_kit__handler(env, receiver, name, &fn)) {
    js_value_t *argv[1] = {bare_foundation_bridge(env, registry, object)};

    err = js_call_function(env, receiver, fn, 1, argv, NULL);
    (void) err;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);
}

// Without an answer, or with one that threw, the change is allowed, as it is
// by AppKit without a delegate.
static BOOL
bare_app_kit__answer_replacement(js_env_t *env, js_ref_t *ctx, const char *name, int32_t location, int32_t length, NSString *string) {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  js_value_t *argv[3];

  err = js_create_int32(env, location, &argv[0]);
  assert(err == 0);

  err = js_create_int32(env, length, &argv[1]);
  assert(err == 0);

  argv[2] = bare_app_kit__from_string(env, string);

  bool answer = true;

  js_value_t *result;
  bool value;
  if (bare_app_kit__answer(env, ctx, name, 3, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_bool(env, result, name, &value))) {
    answer = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return answer;
}

static js_value_t *
bare_app_kit__from_point(js_env_t *env, NSPoint point) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_double(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("x", point.x)
  V("y", point.y)
#undef V

  return result;
}

static js_value_t *
bare_app_kit__from_data(js_env_t *env, NSData *data) {
  int err;

  js_value_t *result;

  if (data == nil) {
    err = js_get_null(env, &result);
    assert(err == 0);
  } else {
    void *bytes;
    err = js_create_arraybuffer(env, data.length, &bytes, &result);
    assert(err == 0);

    memcpy(bytes, data.bytes, data.length);
  }

  return result;
}

static bool
bare_app_kit__read_data(js_env_t *env, js_value_t *value, const char *name, NSData **result) {
  int err;

  bool is;
  err = js_is_arraybuffer(env, value, &is);
  assert(err == 0);

  if (!is) {
    err = js_throw_type_errorf(env, NULL, "Expected an ArrayBuffer for '%s'", name);
    assert(err == 0);

    return false;
  }

  void *bytes;
  size_t len;
  err = js_get_arraybuffer_info(env, value, &bytes, &len);
  assert(err == 0);

  *result = [NSData dataWithBytes:bytes length:len];

  return true;
}

// An `ArrayBuffer`, or `nil` for `null` and `undefined`.
static bool
bare_app_kit__read_nullable_data(js_env_t *env, js_value_t *value, const char *name, NSData **result) {
  if (!bare_app_kit__is_nullish(env, value)) return bare_app_kit__read_data(env, value, name, result);

  *result = nil;

  return true;
}

static js_value_t *
bare_app_kit__from_range(js_env_t *env, NSRange range) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_int32(env, n == NSNotFound ? -1 : (int32_t) n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("location", range.location)
  V("length", range.length)
#undef V

  return result;
}

static js_value_t *
bare_app_kit__from_objects(js_env_t *env, bare_foundation_registry_t *registry, NSArray *objects) {
  int err;

  js_value_t *result;
  err = js_create_array_with_length(env, objects.count, &result);
  assert(err == 0);

  for (NSUInteger i = 0, n = objects.count; i < n; i++) {
    err = js_set_element(env, result, (uint32_t) i, bare_foundation_bridge(env, registry, objects[i]));
    assert(err == 0);
  }

  return result;
}

static bool
bare_app_kit__read_objects(js_env_t *env, bare_foundation_registry_t *registry, js_value_t *value, const char *name, Class type, NSArray **result) {
  uint32_t len;
  if (!bare_app_kit__read_array(env, value, name, &len)) return false;

  NSMutableArray *objects = [NSMutableArray arrayWithCapacity:len];

  for (uint32_t i = 0; i < len; i++) {
    void *object;
    if (bare_foundation_read_type(env, registry, bare_app_kit__element(env, value, i), name, type, &object) < 0) return false;

    [objects addObject:(__bridge id) object];
  }

  *result = objects;

  return true;
}

static js_value_t *
bare_app_kit_event_mask(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    id object = (__bridge id) handle;

    // An object of a plain AppKit class has nothing to report, so listening to
    // it does nothing.
    if (![object conformsToProtocol:@protocol(BareEventTarget)]) return NULL;

    id<BareEventTarget> target = object;

    if (argc == 1) {
      err = js_create_int32(env, target.eventMask, &result);
      assert(err == 0);
    } else {
      int32_t mask;
      if (!bare_app_kit__read_int32(env, argv[1], "mask", &mask)) return NULL;

      target.eventMask = mask;
    }
  }

  return result;
}

// The attributes that cross, by the name of their constant, the kind of their
// value and its class.
#define BARE_APP_KIT_ATTRIBUTES(V) \
  V(FONT, NSFontAttributeName, object, NSFont) \
  V(PARAGRAPH_STYLE, NSParagraphStyleAttributeName, object, NSParagraphStyle) \
  V(FOREGROUND_COLOR, NSForegroundColorAttributeName, object, NSColor) \
  V(BACKGROUND_COLOR, NSBackgroundColorAttributeName, object, NSColor) \
  V(UNDERLINE_COLOR, NSUnderlineColorAttributeName, object, NSColor) \
  V(STRIKETHROUGH_COLOR, NSStrikethroughColorAttributeName, object, NSColor) \
  V(STROKE_COLOR, NSStrokeColorAttributeName, object, NSColor) \
  V(CURSOR, NSCursorAttributeName, object, NSCursor) \
  V(LIGATURE, NSLigatureAttributeName, number, NSNumber) \
  V(KERN, NSKernAttributeName, number, NSNumber) \
  V(STRIKETHROUGH_STYLE, NSStrikethroughStyleAttributeName, number, NSNumber) \
  V(UNDERLINE_STYLE, NSUnderlineStyleAttributeName, number, NSNumber) \
  V(STROKE_WIDTH, NSStrokeWidthAttributeName, number, NSNumber) \
  V(BASELINE_OFFSET, NSBaselineOffsetAttributeName, number, NSNumber) \
  V(OBLIQUENESS, NSObliquenessAttributeName, number, NSNumber) \
  V(EXPANSION, NSExpansionAttributeName, number, NSNumber) \
  V(SUPERSCRIPT, NSSuperscriptAttributeName, number, NSNumber) \
  V(TOOL_TIP, NSToolTipAttributeName, string, NSString) \
  V(TEXT_EFFECT, NSTextEffectAttributeName, string, NSString) \
  V(LINK, NSLinkAttributeName, url, NSURL)

typedef enum {
  bare_app_kit_attribute_none,
  bare_app_kit_attribute_object,
  bare_app_kit_attribute_number,
  bare_app_kit_attribute_string,
  bare_app_kit_attribute_url,
} bare_app_kit_attribute_kind_t;

static bare_app_kit_attribute_kind_t
bare_app_kit__attribute_kind(NSAttributedStringKey key) {
#define V(name, constant, kind, type) \
  if ([key isEqualToString:constant]) return bare_app_kit_attribute_##kind;
  BARE_APP_KIT_ATTRIBUTES(V)
#undef V

  return bare_app_kit_attribute_none;
}

static Class
bare_app_kit__attribute_type(NSAttributedStringKey key) {
#define V(name, constant, kind, type) \
  if ([key isEqualToString:constant]) return [type class];
  BARE_APP_KIT_ATTRIBUTES(V)
#undef V

  return nil;
}

// Attributes of a kind that does not cross are left out.
static js_value_t *
bare_app_kit__from_attributes(js_env_t *env, bare_foundation_registry_t *registry, NSDictionary<NSAttributedStringKey, id> *attributes) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

  for (NSAttributedStringKey key in attributes) {
    id value = attributes[key];

    js_value_t *converted;

    switch (bare_app_kit__attribute_kind(key)) {
    case bare_app_kit_attribute_none:
      continue;

    case bare_app_kit_attribute_object:
      converted = bare_foundation_bridge(env, registry, value);
      break;

    case bare_app_kit_attribute_number:
      err = js_create_double(env, [value doubleValue], &converted);
      assert(err == 0);
      break;

    case bare_app_kit_attribute_string:
      converted = bare_app_kit__from_string(env, value);
      break;

    case bare_app_kit_attribute_url:
      // A link may be an `NSURL` or an `NSString`.
      converted = bare_app_kit__from_string(env, [value isKindOfClass:[NSURL class]] ? [value absoluteString] : value);
      break;
    }

    err = js_set_named_property(env, result, key.UTF8String, converted);
    assert(err == 0);
  }

  return result;
}

static bool
bare_app_kit__read_attributes(js_env_t *env, bare_foundation_registry_t *registry, js_value_t *value, NSDictionary<NSAttributedStringKey, id> **result) {
  int err;

  NSMutableDictionary<NSAttributedStringKey, id> *attributes = [NSMutableDictionary dictionary];

  js_value_t *keys;
  err = js_get_property_names(env, value, &keys);
  assert(err == 0);

  uint32_t len;
  err = js_get_array_length(env, keys, &len);
  assert(err == 0);

  for (uint32_t i = 0; i < len; i++) {
    js_value_t *name = bare_app_kit__element(env, keys, i);

    js_value_t *val;
    err = js_get_property(env, value, name, &val);
    assert(err == 0);

    NSAttributedStringKey key = bare_app_kit__to_string(env, name);

    const char *label = key.UTF8String;

    id converted = nil;

    switch (bare_app_kit__attribute_kind(key)) {
    case bare_app_kit_attribute_none:
      continue;

    case bare_app_kit_attribute_object:
      if (!bare_app_kit__read_object(env, registry, val, label, bare_app_kit__attribute_type(key), &converted)) return false;
      break;

    case bare_app_kit_attribute_number: {
      double number;
      if (!bare_app_kit__read_double(env, val, label, &number)) return false;

      converted = @(number);
      break;
    }

    case bare_app_kit_attribute_string: {
      NSString *string;
      if (!bare_app_kit__read_string(env, val, label, &string)) return false;

      converted = string;
      break;
    }

    case bare_app_kit_attribute_url: {
      NSURL *url;
      if (!bare_app_kit__read_url(env, val, label, &url)) return false;

      converted = url;
      break;
    }
    }

    attributes[key] = converted;
  }

  *result = attributes;

  return true;
}

static js_value_t *
bare_app_kit__from_types(js_env_t *env, bare_foundation_registry_t *registry, NSArray<UTType *> *types) {
  int err;

  js_value_t *result;
  err = js_create_array_with_length(env, types.count, &result);
  assert(err == 0);

  for (NSUInteger i = 0, n = types.count; i < n; i++) {
    err = js_set_element(env, result, (uint32_t) i, bare_foundation_bridge(env, registry, types[i]));
    assert(err == 0);
  }

  return result;
}

static bool
bare_app_kit__read_types(js_env_t *env, bare_foundation_registry_t *registry, js_value_t *value, const char *name, NSArray<UTType *> **result) {
  return bare_app_kit__read_objects(env, registry, value, name, [UTType class], result);
}

// An `NSIndexPath` of a collection view as a `[section, item]` pair.
static js_value_t *
bare_app_kit__from_index_path(js_env_t *env, NSIndexPath *path) {
  int err;

  js_value_t *result;
  err = js_create_array_with_length(env, 2, &result);
  assert(err == 0);

  const NSInteger values[] = {path.section, path.item};

  for (uint32_t i = 0; i < 2; i++) {
    js_value_t *value;
    err = js_create_int64(env, values[i], &value);
    assert(err == 0);

    err = js_set_element(env, result, i, value);
    assert(err == 0);
  }

  return result;
}

static bool
bare_app_kit__read_index_path(js_env_t *env, js_value_t *value, const char *name, NSIndexPath **result) {
  uint32_t len;
  if (!bare_app_kit__read_array(env, value, name, &len)) return false;

  int32_t values[2];

  for (uint32_t i = 0; i < 2; i++) {
    if (!bare_app_kit__read_int32(env, bare_app_kit__element(env, value, i), i == 0 ? "section" : "item", &values[i])) return false;
  }

  *result = [NSIndexPath indexPathForItem:values[1] inSection:values[0]];

  return true;
}

static js_value_t *
bare_app_kit__from_index_paths(js_env_t *env, NSSet<NSIndexPath *> *paths) {
  int err;

  NSArray<NSIndexPath *> *sorted = [paths.allObjects sortedArrayUsingSelector:@selector(compare:)];

  js_value_t *result;
  err = js_create_array_with_length(env, sorted.count, &result);
  assert(err == 0);

  for (NSUInteger i = 0, n = sorted.count; i < n; i++) {
    err = js_set_element(env, result, (uint32_t) i, bare_app_kit__from_index_path(env, sorted[i]));
    assert(err == 0);
  }

  return result;
}

static bool
bare_app_kit__read_index_paths(js_env_t *env, js_value_t *value, const char *name, NSSet<NSIndexPath *> **result) {
  uint32_t len;
  if (!bare_app_kit__read_array(env, value, name, &len)) return false;

  NSMutableSet<NSIndexPath *> *paths = [NSMutableSet setWithCapacity:len];

  for (uint32_t i = 0; i < len; i++) {
    NSIndexPath *path;
    if (!bare_app_kit__read_index_path(env, bare_app_kit__element(env, value, i), name, &path)) return false;

    [paths addObject:path];
  }

  *result = paths;

  return true;
}

// An `NSIndexSet` as an array of indexes.
static js_value_t *
bare_app_kit__from_index_set(js_env_t *env, NSIndexSet *indexes) {
  int err;

  js_value_t *result;
  err = js_create_array_with_length(env, indexes.count, &result);
  assert(err == 0);

  __block uint32_t i = 0;

  [indexes enumerateIndexesUsingBlock:^(NSUInteger index, BOOL *stop) {
    js_value_t *value;
    int err = js_create_int64(env, (int64_t) index, &value);
    assert(err == 0);

    err = js_set_element(env, result, i++, value);
    assert(err == 0);
  }];

  return result;
}

static bool
bare_app_kit__read_index_set(js_env_t *env, js_value_t *value, const char *name, NSIndexSet **result) {
  uint32_t len;
  if (!bare_app_kit__read_array(env, value, name, &len)) return false;

  NSMutableIndexSet *indexes = [NSMutableIndexSet indexSet];

  for (uint32_t i = 0; i < len; i++) {
    uint32_t index;
    if (!bare_app_kit__read_uint32(env, bare_app_kit__element(env, value, i), name, &index)) return false;

    [indexes addIndex:index];
  }

  *result = indexes;

  return true;
}

// Calls the method `name` of the wrapper of `ctx` with the arguments that
// `arguments` makes within the handle scope of the call.
static void
bare_app_kit__emit_with(js_env_t *env, js_ref_t *ctx, const char *name, size_t argc, void (^arguments)(js_value_t *argv[])) {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  js_value_t *receiver;
  err = js_get_reference_value(env, ctx, &receiver);
  assert(err == 0);

  js_value_t *fn;

  if (receiver != NULL && bare_app_kit__handler(env, receiver, name, &fn)) {
    js_value_t *argv[argc > 0 ? argc : 1];
    arguments(argv);

    err = js_call_function(env, receiver, fn, argc, argv, NULL);
    (void) err;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);
}
