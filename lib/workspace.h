#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_workspace_open_url(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    NSURL *url;
    if (!bare_app_kit__read_url(env, argv[0], "url", &url)) return NULL;

    err = js_get_boolean(env, [[NSWorkspace sharedWorkspace] openURL:url], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_activate_file_viewer_selecting_urls(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    NSArray<NSURL *> *urls;
    if (!bare_app_kit__read_urls(env, argv[0], "fileURLs", &urls)) return NULL;

    [[NSWorkspace sharedWorkspace] activateFileViewerSelectingURLs:urls];
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_icon_for_file(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    NSString *path;
    if (!bare_app_kit__read_string(env, argv[0], "fullPath", &path)) return NULL;

    result = bare_foundation_bridge(env, registry, [[NSWorkspace sharedWorkspace] iconForFile:path]);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_icon_for_content_type(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result = NULL;

  void *content_type;
  if (bare_foundation_read_type(env, registry, argv[0], "contentType", [UTType class], &content_type) < 0) return NULL;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [[NSWorkspace sharedWorkspace] iconForContentType:(__bridge UTType *) content_type]);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_url_for_application_with_bundle_identifier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    NSString *identifier;
    if (!bare_app_kit__read_string(env, argv[0], "bundleIdentifier", &identifier)) return NULL;

    result = bare_app_kit__from_url(env, [[NSWorkspace sharedWorkspace] URLForApplicationWithBundleIdentifier:identifier]);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_url_for_application_to_open_url(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    NSURL *url;
    if (!bare_app_kit__read_url(env, argv[0], "url", &url)) return NULL;

    result = bare_app_kit__from_url(env, [[NSWorkspace sharedWorkspace] URLForApplicationToOpenURL:url]);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_is_file_package_at_path(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    NSString *path;
    if (!bare_app_kit__read_string(env, argv[0], "fullPath", &path)) return NULL;

    err = js_get_boolean(env, [[NSWorkspace sharedWorkspace] isFilePackageAtPath:path], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_hide_other_applications(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result = NULL;

  [[NSWorkspace sharedWorkspace] hideOtherApplications];

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_application_at_url(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  js_value_t *result = NULL;

  NSURL *url;
  if (!bare_app_kit__read_url(env, argv[0], "applicationURL", &url)) return NULL;

  void *configuration;
  if (bare_foundation_read_type(env, registry, argv[1], "configuration", [NSWorkspaceOpenConfiguration class], &configuration) < 0) return NULL;

  js_ref_t *completion = bare_app_kit__completion(env, argv[2]);

  @autoreleasepool {
    [[NSWorkspace sharedWorkspace] openApplicationAtURL:url
                                          configuration:(__bridge NSWorkspaceOpenConfiguration *) configuration
                                      completionHandler:^(NSRunningApplication *application, NSError *error) {
                                        // AppKit calls this on a queue of its own.
                                        [application retain];
                                        [error retain];

                                        dispatch_async(dispatch_get_main_queue(), ^{
                                          bare_app_kit__complete(env, completion, 2, ^(js_value_t *argv[]) {
                                            argv[0] = bare_foundation_bridge(env, registry, application);
                                            argv[1] = bare_app_kit__from_error(env, error);
                                          });

                                          [application release];
                                          [error release];
                                        });
                                      }];
  }

  return result;
}
